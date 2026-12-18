---
'@clickhouse/click-ui': patch
---

Fix code copied from a `CodeBlock` with `wrapLines` and line numbers getting an empty line after every line when pasted into a rich-text editor, and stop Safari from copying the line numbers.
