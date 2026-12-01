# Alert

> An inline message with a state (neutral, success, warning, danger, info).

- Import: `import { Alert } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Alert`
- Family: Display (Storybook `Display/Alert`)
- Source: `src/components/Alert/Alert.tsx`

## Usage

```tsx
import { Alert } from '@clickhouse/click-ui';

export const Example = () => (
  <Alert
    text="An alert example"
    state="success"
  />
);
```

Example built from the `Playground` story args.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | `ReactNode` | yes |  |  |
| `className` | `string` | no |  |  |
| `customIcon` | `IconName` | no |  |  |
| `dismissible` | `boolean` | no |  |  |
| `onDismiss` | `() => void` | no |  |  |
| `preserveLineBreaks` | `boolean` | no | `false` | When true, string `text` keeps `\n` line breaks. Defaults to `false`. |
| `showIcon` | `boolean` | no | `true` |  |
| `size` | `'small' \| 'medium'` | no | `'small'` |  |
| `state` | `'neutral' \| 'success' \| 'warning' \| 'danger' \| 'info'` | no | `'neutral'` |  |
| `title` | `ReactNode` | no | `''` |  |
| `type` | `'default' \| 'banner'` | no | `'default'` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type AlertState = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

type AlertSize = 'small' | 'medium';

type AlertType = 'default' | 'banner';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;
```

## Data attributes

No state data attributes.

`data-testid` values set by the component: `click-alert`, `click-alert-dismiss-button`.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- The message goes in `text`, not in children.
- `dismissible` only shows the close button; hide the alert yourself in `onDismiss`.
