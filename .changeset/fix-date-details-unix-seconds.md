---
'@clickhouse/click-ui': patch
---

Show the correct Unix timestamp in `DateDetails` for dates with 500 ms or more, which were rounded up to the next second.
