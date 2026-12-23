---
'@clickhouse/click-ui': patch
---

Fix logos, icons, flags and payment icons losing gradients or clip paths when the same asset, or two assets that shared an internal id, show on one page. Each rendered copy now gets its own SVG ids.
