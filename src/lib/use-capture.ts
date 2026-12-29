import { useState } from 'react';

import { type CaptureResult, confirmCapture, proposeCapture, type Proposed } from './ai-capture';
import { errorText } from './use-notice';

/**
 * The state of quick capture: the sentence, the proposals, and what a confirm did. AiShell holds it, as it holds
 * `useAiChat`, so closing the panel loses nothing. A confirm writes records: its result has to be there when the person
 * comes back, or they enter the same thing again (#363).
 */
export function useCapture(origin: string) {
  const [text, setText] = useState('');
  const [proposed, setProposed] = useState<Proposed | undefined>(undefined);
  const [skipped, setSkipped] = useState<ReadonlySet<string>>(new Set());
  const [results, setResults] = useState<CaptureResult[] | undefined>(undefined);
  const [message, setMessage] = useState<{ kind: 'status' | 'error'; text: string } | undefined>(
    undefined,
  );
  const [busy, setBusy] = useState(false);

  const reset = () => {
    setProposed(undefined);
    setSkipped(new Set());
    setResults(undefined);
    setMessage(undefined);
  };

  const ask = async () => {
    const sentence = text.trim();
    if (!sentence || busy) return;
    setBusy(true);
    reset();
    try {
      const answer = await proposeCapture(origin, sentence);
      if (answer.proposals.length === 0)
        setMessage({
          kind: 'status',
          text: answer.note || 'Nothing to record from that sentence.',
        });
      else setProposed(answer);
    } catch (cause) {
      setMessage({ kind: 'error', text: errorText(cause) });
    } finally {
      setBusy(false);
    }
  };

  const confirm = async () => {
    if (!proposed || busy) return;
    const approve = proposed.proposals.filter((p) => !skipped.has(p.id)).map((p) => p.id);
    if (approve.length === 0) return;
    setBusy(true);
    setMessage(undefined);
    try {
      const answer = await confirmCapture(origin, proposed.captureId, approve);
      setResults(answer.results);
      setProposed(undefined);
      setText('');
      setMessage({
        kind: 'status',
        text: answer.results.every((r) => r.ok)
          ? 'Recorded.'
          : 'Some records could not be created. See the list.',
      });
    } catch (cause) {
      setMessage({ kind: 'error', text: errorText(cause) });
    } finally {
      setBusy(false);
    }
  };

  const toggle = (id: string, include: boolean) =>
    setSkipped((previous) => {
      const next = new Set(previous);
      if (include) next.delete(id);
      else next.add(id);
      return next;
    });

  // Once the request is sent the records are being created, so there is nothing left to cancel.
  const cancel = () => {
    if (!busy) reset();
  };

  return { text, setText, proposed, skipped, toggle, results, message, busy, ask, confirm, cancel };
}
