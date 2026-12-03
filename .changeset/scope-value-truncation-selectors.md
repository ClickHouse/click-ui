---
'@clickhouse/click-ui': patch
---

Stop icon wrappers from unintentionally receiving text-truncation styling inside Select triggers and input fields (follow-up to the Icon `span` change). `NumberField` start/end adornments (for example `$` or `units`) are no longer force-truncated and lay out naturally; field values still truncate as before.
