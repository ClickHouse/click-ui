---
'@clickhouse/click-ui': patch
---

Stop `InputWrapper` and `Select` from styling the first `span` inside them. The date range value in `DateRangePicker` and `DateTimeRangePicker` keeps its own styles.

Visual: unchanged for Click UI components. A `span` you pass as `startContent` or `endContent` to a field is no longer truncated automatically, so use `TextTruncate` if you need that.
