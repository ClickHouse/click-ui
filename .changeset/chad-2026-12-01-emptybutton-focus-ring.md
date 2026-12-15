---
'@clickhouse/click-ui': patch
---

Show a focus ring on the close button of `Dialog`, `ConfirmationDialog` and `Flyout` when it gets keyboard focus. Their shared base button removed the outline and put nothing in its place. The ring now matches `IconButton`. What to check: screenshot tests taken right after a Dialog or Flyout opens can now show the ring on the close button, because the dialog moves focus there.
