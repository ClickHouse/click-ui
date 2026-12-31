---
'@clickhouse/click-ui': patch
---

Fix chip reordering in a `sortable` `MultiSelect`. A dragged chip now moves to the place where it is dropped, and the other chips keep their order. Before, it swapped places with the chip at that position.
