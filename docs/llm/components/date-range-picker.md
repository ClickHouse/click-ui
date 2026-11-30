# DateRangePicker

> An input that opens a calendar to pick a start and end date, with optional presets.

- Import: `import { DateRangePicker } from '@clickhouse/click-ui';`
- Family: Display (Storybook `Display/DateRangePicker`)
- Source: `src/components/DatePicker/DateRangePicker.tsx`
- Renders these Click UI components: [Container](./container.md), [Dropdown](./dropdown.md), [IconButton](./icon-button.md), [InputWrapper](./input-wrapper.md), [Panel](./panel.md), [Text](./text.md)

## Usage

```tsx
import { DateRangePicker } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [range, setRange] = useState<{ start?: Date; end?: Date }>({});
  return (
    <DateRangePicker
      startDate={range.start}
      endDate={range.end}
      onSelectDateRange={(start, end) => setRange({ start, end })}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `onSelectDateRange` | `(selectedStartDate: Date, selectedEndDate: Date) => void` | yes |  |  |
| `allowOnlyDatesList` | `readonly Date[]` | no |  |  |
| `data-testid` | `string` | no |  |  |
| `disabled` | `boolean` | no | `false` |  |
| `endDate` | `Date` | no |  |  |
| `futureDatesDisabled` | `boolean` | no | `false` |  |
| `futureStartDatesDisabled` | `boolean` | no | `false` |  |
| `maxRangeLength` | `number` | no | `-1` |  |
| `openDirection` | `'left' \| 'right'` | no | `'right'` |  |
| `placeholder` | `string` | no | `'start date – end date'` |  |
| `predefinedDatesList` | `readonly DateRange[]` | no |  |  |
| `responsivePositioning` | `boolean` | no | `true` |  |
| `startDate` | `Date` | no |  |  |
| `timezone` | `'system' \| 'UTC'` | no | `'system'` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type OpenDirection = 'left' | 'right';

interface DateRange {
  startDate: Date;
  endDate: Date;
}

type Timezone = 'system' | 'UTC';
```

## Data attributes

No state data attributes.

`data-testid` values set by the component: `calendar-title`, `datepicker-calendar-container`, `datepicker-input`, `daterangepicker-input`, `datetimepicker-input`, `months-grid`, `predefined-dates-list`, `years-grid`.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- The value is two props, `startDate` and `endDate`, and one callback, `onSelectDateRange(start, end)`.
- Build `predefinedDatesList` with `getPredefinedMonthsForDateRangePicker(n)`.
