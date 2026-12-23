---
'@clickhouse/click-ui': patch
---

Fix `FileMultiUpload` ignoring a file that is chosen in the file dialog twice in a row, for example after the first upload was removed from the list. `FileUpload` now also reports an unsupported file each time it is chosen, not only the first time.
