---
'@clickhouse/click-ui': minor
---

Fix `DateTimeRangePicker` changing times between midnight and 1 am to the afternoon. Editing such a time, by typing or by passing it back as `startDate` or `endDate`, no longer turns it into a pm time.

- `startDate` and `endDate` are shown as passed. A date at midnight now shows as 12:00 am, not 12:00 pm.
- Typing 00:00 in the time field keeps midnight, with am or pm selected. Other typed hours up to 12 are read with the selected am or pm, so 12 with am is midnight, not noon.
- Clicking a day keeps the time already set on that side, or uses noon when that side has no date yet. With `futureDatesDisabled` (or `futureStartDatesDisabled` for the start date), a time later than now becomes the current minute (or second, when seconds are shown).
- The time field shows the new time when the date changes from outside the field.
