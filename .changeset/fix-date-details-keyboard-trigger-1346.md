---
'@clickhouse/click-ui': patch
---

`DateDetails` can now be opened with the keyboard. The trigger is a `button` that takes focus with Tab, opens with Enter or Space, and carries `aria-haspopup` and `aria-expanded`. Before, those attributes sat on a `div` that could not be focused.

Visual: the trigger shows a focus ring on keyboard focus. The text looks the same.
