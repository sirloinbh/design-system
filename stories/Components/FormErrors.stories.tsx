import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState } from 'react';

import { ErrorSummary, type SummaryError } from '../../src/components/form-errors/error-summary';
import { useInlineValidation } from '../../src/components/form-errors/use-inline-validation';
import { Button } from '../../src/components/ui/button';
import { FieldError } from '../../src/components/ui/field';
import { Input } from '../../src/components/ui/input';

const meta = {
  id: 'components-formerrors',
  title: 'Components/Text input/FormErrors',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const required = (label: string) => (value: string) =>
  value.trim() ? undefined : `Enter ${label}`;
const positive = (value: string) => (Number(value) > 0 ? undefined : 'Enter a number above zero');

function WorkoutForm({ submitted }: { submitted: boolean }) {
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [summary, setSummary] = useState<SummaryError[]>([]);
  const nameField = useInlineValidation({
    name: 'name',
    value: name,
    validate: required('a name'),
  });
  const weightField = useInlineValidation({ name: 'weight', value: weight, validate: positive });

  const submit = () => {
    setAttempts((n) => n + 1);
    const okName = nameField.check();
    const okWeight = weightField.check();
    setSummary([
      ...(okName ? [] : [{ name: 'name', label: 'Name', message: required('a name')(name) ?? '' }]),
      ...(okWeight ? [] : [{ name: 'weight', label: 'Weight', message: positive(weight) ?? '' }]),
    ]);
  };
  // A story that opens already submitted shows the summary without any interaction.
  const started = useRef(false);
  useEffect(() => {
    if (submitted && !started.current) {
      started.current = true;
      submit();
    }
  });

  return (
    <form
      noValidate
      className="flex max-w-md flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <ErrorSummary errors={summary} focusKey={attempts} />
      <div className="flex flex-col gap-1">
        <label htmlFor="story-name" className="text-body-sm font-medium">
          Name
        </label>
        <Input
          id="story-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          {...nameField.fieldProps}
        />
        <FieldError name="name">{nameField.error}</FieldError>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="story-weight" className="text-body-sm font-medium">
          Weight
        </label>
        <Input
          id="story-weight"
          inputMode="decimal"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          {...weightField.fieldProps}
        />
        <FieldError name="weight">{weightField.error}</FieldError>
      </div>
      <Button type="submit">Save</Button>
    </form>
  );
}

// Leave a field empty and tab away: its message appears. It clears as soon as the value is fixed.
export const InlineValidation: Story = {
  name: 'Inline validation',
  render: () => <WorkoutForm submitted={false} />,
};

// A submit with errors: the summary takes focus and each line links to its field.
export const SummaryAfterSubmit: Story = {
  name: 'Error summary',
  render: () => <WorkoutForm submitted />,
};
