---
'@clickhouse/click-ui': minor
---

Add an `onSearchChange` prop to `Select`, `MultiSelect` and `CheckboxMultiSelect`. It's called with the search text whenever it changes, so you can load more options as the user types. Options added during a search now show up when they match, without clearing the search first.

Visual: unchanged.
