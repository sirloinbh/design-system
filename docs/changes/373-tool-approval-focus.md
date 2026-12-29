# A stray key press no longer approves a permanent change (#373)

Release: patch

- Issue: [sirloinbh/design-system#373](https://github.com/sirloinbh/design-system/issues/373)
- A `destructive` `ToolApproval` starts with focus on Refuse. Others still start on Allow.
- When the person is typing in a field, the request leaves focus there and is announced with `role="alert"`.
- Chose Refuse over the heading: a stray Enter then refuses, which changes nothing, and a keyboard user can still answer at once.

## Verification

- Tests for a destructive request and for a request that appears while a text field has focus.
