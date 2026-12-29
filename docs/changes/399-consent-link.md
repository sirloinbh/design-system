# The AI shell links to the consent page (#399)

Release: minor

- Issue: [sirloinbh/design-system#399](https://github.com/sirloinbh/design-system/issues/399)
- When shared-ai refuses with `code: "consent_required"` and a `consentUrl`, the chat and Quick capture show a link "Open the consent page" under the message. Before, the address was only text.
- The address becomes a link only when it is https and on the sign-in service that belongs to the AI service in use (`https://ai.example.com` and `https://auth.example.com`). Anything else stays text.
- Both clients now read a failed answer with one function, `errorFrom`. `ChatError` has a new field `consentUrl`.
- The today cards of home read the same answer with their own code (`today-data.ts`) and show the message as text. A link there needs a change in home.

## Verification

- Tests for the link in both modes, and for a missing address, another reason, another site, plain http and a script address.
