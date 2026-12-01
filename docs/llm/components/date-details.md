# DateDetails

> A relative date ("2 hours ago") that shows the exact date and time zones on hover.

- Import: `import { DateDetails } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/DateDetails`
- Family: Display (Storybook `Display/DateDetails`)
- Source: `src/components/DateDetails/DateDetails.tsx`
- Renders these Click UI components: [Container](./container.md), [GridContainer](./grid-container.md), [Link](./link.md), [Popover](./popover.md), [Text](./text.md)

## Usage

```tsx
import { DateDetails } from '@clickhouse/click-ui';

export const Example = () => <DateDetails date={new Date('2026-01-15T09:30:00Z')} />;
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `date` | `Dayjs \| Date \| string \| number` | yes |  |  |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | no | `'top'` |  |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | no | `'sm'` |  |
| `systemTimeZone` | `string` | no |  |  |
| `weight` | `'normal' \| 'medium' \| 'semibold' \| 'bold' \| 'mono'` | no | `'normal'` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type ArrowPosition = 'top' | 'right' | 'bottom' | 'left';

type TextSize = 'xs' | 'sm' | 'md' | 'lg';

type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold' | 'mono';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.
