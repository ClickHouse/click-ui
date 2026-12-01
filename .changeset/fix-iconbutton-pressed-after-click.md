---
'@clickhouse/click-ui': patch
---

Stop `IconButton` from looking pressed after a mouse click. The pressed colors stayed until focus moved somewhere else; they now show only while the button is held down. Keyboard focus is unchanged.
