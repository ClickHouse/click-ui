---
'@clickhouse/click-ui': patch
---

Name the buttons inside `TextField`, `SearchField` (also inside `AutoComplete`) and `PasswordField`, and show a focus ring on them. The clear button was "clear input" on every field. It is now "Clear" plus the field label, for example "Clear Search". A field without a label uses its `aria-label`, or "Clear input". After a clear, focus goes back to the field. The password toggle was named after its icon, "eye" or "eye-closed". It is now "Show password" or "Hide password". The `TextField` loading spinner is now "Loading" instead of "loading-animated". What to check: tests that find these buttons or the spinner by their old names.
