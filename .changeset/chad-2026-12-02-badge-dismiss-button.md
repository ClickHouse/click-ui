---
'@clickhouse/click-ui': minor
---

Make the `Badge` dismiss control a button that keyboard users can reach. It is named "Close" (it was an image named "close"), and on keyboard focus the whole badge shows one ring, which keeps 3:1 contrast on every badge type. New optional prop `closeElement`: set it to `'span'` only when the badge sits inside another button. The control is then mouse-only and hidden from screen readers, so give keyboard users another way to remove the item. `MultiSelect` does this, and its listbox stays the keyboard path. What to check: tests that find the dismiss control by role `img` or by the exact name "close".
