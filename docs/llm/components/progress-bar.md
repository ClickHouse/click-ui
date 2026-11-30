# ProgressBar

> A horizontal bar that shows the progress of a task, with a label and messages.

- Import: `import { ProgressBar } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/ProgressBar`
- Family: Display (Storybook `Display/ProgressBar`)
- Source: `src/components/ProgressBar/ProgressBar.tsx`
- Renders these Click UI components: [IconButton](./icon-button.md)

## Usage

```tsx
import { ProgressBar } from '@clickhouse/click-ui';

export const Example = () => (
  <ProgressBar
    label="Importing"
    progress={40}
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `progress` | `number` | yes |  |  |
| `dir` | `'start' \| 'end'` | no | `'start'` |  |
| `dismissable` | `boolean` | no | `false` |  |
| `error` | `ReactNode` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `onCancel` | `() => void` | no |  |  |
| `orientation` | `'vertical' \| 'horizontal'` | no | `'horizontal'` |  |
| `successMessage` | `ReactNode` | no |  |  |
| `type` | `'default' \| 'small'` | no | `'default'` |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Data attributes

No state data attributes.

`data-testid` values set by the component: `progressbar-close`.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- `error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.
- `progress` is a percentage from 0 to 100.
- The prop is spelled `dismissable`; with it, `onCancel` runs when the close button is pressed.
