---
'@clickhouse/click-ui': patch
---

`Button` hover colors now ease in and out over 100ms instead of snapping. The hover rules pointed at a transition variable that doesn't exist, so the transition never applied. `Link` hover now eases back out too, not just in.
