# DateTimeRangePicker

> A date range picker that also sets the start and end time.

- Import: `import { DateTimeRangePicker } from '@clickhouse/click-ui';`
- Family: Display (Storybook `Display/DateTimeRangePicker`)
- Source: `src/components/DatePicker/DateTimeRangePicker.tsx`
- Renders these Click UI components: [Container](./container.md), [Dropdown](./dropdown.md), [IconButton](./icon-button.md), [InputWrapper](./input-wrapper.md), [Text](./text.md), [TextField](./text-field.md)

## Usage

```tsx
import { DateTimeRangePicker } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [range, setRange] = useState<{ start?: Date; end?: Date }>({});
  return (
    <DateTimeRangePicker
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
| `onSelectDateRange` | `( startDate: Date, endDate: Date, predefinedDateLabel?: string ) => void` | yes |  |  |
| `closeOnDateRangeSelected` | `boolean` | no | `false` |  |
| `data-testid` | `string` | no |  |  |
| `defaultActiveTab` | `'startDate' \| 'endDate'` | no |  |  |
| `disabled` | `boolean` | no | `false` |  |
| `endDate` | `Date` | no |  |  |
| `futureDatesDisabled` | `boolean` | no | `false` |  |
| `futureStartDatesDisabled` | `boolean` | no | `false` |  |
| `maxRangeLength` | `number` | no | `-1` |  |
| `openDirection` | `'left' \| 'right'` | no | `'right'` |  |
| `placeholder` | `string` | no | `'start date – end date'` |  |
| `predefinedTimesList` | `readonly DateRangeListItem[]` | no |  |  |
| `responsivePositioning` | `boolean` | no | `true` |  |
| `shouldFireIfInvalid` | `boolean` | no | `true` |  |
| `shouldShowSeconds` | `boolean` | no |  |  |
| `startDate` | `Date` | no |  |  |
| `timezone` | `'system' \| 'UTC'` | no | `'system'` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type Tab = 'startDate' | 'endDate';

type OpenDirection = 'left' | 'right';

interface DateRangeListItem {
  dateRange: DateRange;
  label: string;
}

interface DateRange {
  startDate: Date;
  endDate: Date;
}

type Timezone = 'system' | 'UTC';
```

## Data attributes

No state data attributes.

`data-testid` values set by the component: `calendar-title`, `date-time-picker-time-input`, `datepicker-calendar-container`, `datepicker-input`, `daterangepicker-input`, `datetimepicker-input`, `months-grid`, `predefined-times-list`, `tabbed-calendar-trigger-end`, `tabbed-calendar-trigger-start`, `years-grid`.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- The value is two props, `startDate` and `endDate`, and one callback, `onSelectDateRange(start, end)`.
