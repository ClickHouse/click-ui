---
'@clickhouse/click-ui': patch
---

Keep `Grid` keyboard focus and selection inside the grid when `rowStart` is above 0. Arrow Up stops at the first row, and Shift+Arrow after select all extends from the first row.
