# DatePicker

> An input that opens a calendar to pick one date.

- Import: `import { DatePicker } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/DatePicker`
- Family: Display (Storybook `Display/DatePicker`)
- Source: `src/components/DatePicker/DatePicker.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/popover`
- Renders these Click UI components: [Container](./container.md), [Dropdown](./dropdown.md), [IconButton](./icon-button.md), [InputWrapper](./input-wrapper.md), [Text](./text.md)

## Usage

```tsx
import { DatePicker } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [date, setDate] = useState<Date>();
  return (
    <DatePicker
      date={date}
      onSelectDate={setDate}
      placeholder="Pick a date"
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `onSelectDate` | `(selectedDate: Date) => void` | yes |  |  |
| `allowOnlyDatesList` | `readonly Date[]` | no |  |  |
| `container` | `HTMLElement \| null` | no |  |  |
| `data-testid` | `string` | no |  |  |
| `date` | `Date` | no |  |  |
| `disabled` | `boolean` | no | `false` |  |
| `futureDatesDisabled` | `boolean` | no | `false` |  |
| `placeholder` | `string` | no |  |  |
| `responsivePositioning` | `boolean` | no |  | **No effect.** Has no effect: the calendar popup always stays inside the viewport. |
| `timezone` | `'system' \| 'UTC'` | no | `'system'` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type Timezone = 'system' | 'UTC';
```

## Data attributes

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `PopoverTrigger` | `[data-slot="popover-trigger"]` | `data-closed`, `data-disabled`, `data-open` |
| `PopoverContent` | `[data-slot="popover-content"]` | `data-closed`, `data-presentation` (`popover`, `sheet`), `data-open`, `data-starting-style`, `data-ending-style`, `data-side` (`top`, `right`, `bottom`, `left`), `data-align` (`start`, `center`, `end`) |

`data-testid` values set by the component: `calendar-title`, `datepicker-calendar-container`, `datepicker-input`, `daterangepicker-input`, `datetimepicker-input`, `months-grid`, `years-grid`.

## Keyboard and accessibility

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/popover.md`.

## Common mistakes

- `responsivePositioning` is still accepted but has no effect; the prop table says why. Do not pass it in new code.
- The value prop is `date` and the callback is `onSelectDate(date)`; there is no `value` or `onChange`.
- The value is a `Date`, not a string or a `dayjs` object.
