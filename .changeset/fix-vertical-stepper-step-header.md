---
'@clickhouse/click-ui': minor
---

**Breaking:** `VerticalStepper.Step` renders its header as a button only when you pass `onClick`. Without `onClick` the header is plain content: it cannot take focus and has no button role. Before, it was a button that did nothing when clicked.

Visual: the cursor shows whether a step can be clicked: pointer when enabled, not-allowed when disabled, default without `onClick`. The clickable area and the focus ring cover the bubble and the label instead of the full row. The bubble keeps its size and lines up with the first line when a long label wraps.

Migration: no code change is needed for steps that only show progress. Tests that find a step without `onClick` by role `button`, or check that it is disabled, find it by its label text instead, e.g. `getByRole('button', { name: 'Clean up' })` becomes `getByText('Clean up')`.
