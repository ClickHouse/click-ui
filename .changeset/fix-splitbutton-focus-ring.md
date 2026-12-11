---
'@clickhouse/click-ui': patch
---

Show the keyboard focus ring on the main half of `SplitButton`, which was clipped before.

Visual: both halves now draw the focus ring outside the button, like `Button`, with a thin edge in the page background color so the ring stays visible where the two halves meet. With `type="primary"` the ring uses the primary button's ring color.
