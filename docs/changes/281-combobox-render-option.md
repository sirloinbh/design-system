# #281 Combobox: let the caller render each option

Release: minor

`Combobox` has an optional `renderOption(option, { query, active })` prop. An app can draw the matched words with `SearchTermHighlight` or add a second line (brand, serving size) inside a suggestion. Without it the option is the plain string, so nothing changes for current users. The option keeps `aria-label` equal to its plain text when `renderOption` is used, so `getByRole('option', { name })` and `aria-activedescendant` still work. A test shows the `SearchTermHighlight` example; docs/ui-components.md names the prop.
