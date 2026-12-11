---
'@clickhouse/click-ui': minor
---

**Breaking:** `VerticalStepper.Step` renders its header as a button only when you pass `onClick`. Without `onClick` the header is plain content: it cannot take focus and has no button role. Before, it was a button that did nothing when clicked.

Visual: the cursor shows whether a step can be clicked: pointer when enabled, not-allowed when disabled, default without `onClick`. The clickable area and the focus ring cover the dot and the label instead of the full row. The dot keeps its size when a long label wraps.

Migration: a step that must stay focusable, keep its button role or keep a name set with `aria-label` or `aria-labelledby` needs `onClick`; `<VerticalStepper.Step label="Review" status="complete" />` becomes `<VerticalStepper.Step label="Review" status="complete" onClick={goToReview} />`.
