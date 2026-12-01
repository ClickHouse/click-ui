# Badge

> A small label for a status, a count or a tag; optionally dismissible.

- Import: `import { Badge } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Badge`
- Family: Display (Storybook `Display/Badge`)
- Source: `src/components/Badge/Badge.tsx`

## Usage

```tsx
import { Badge } from '@clickhouse/click-ui';

export const Example = () => (
  <Badge
    text="Running"
    state="success"
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | `ReactNode` | yes |  |  |
| `closeElement` | `'button' \| 'span'` | no | `button` | Element for the dismiss control. Use `span` only when the badge sits inside a button (a button cannot contain a button): the control is then pointer-only, so provide another way to remove the item from the keyboard. Defaults to `button`. |
| `dismissible` | `true` | no |  |  |
| `ellipsisContent` | `boolean` | no | `true` |  |
| `icon` | `IconName` | no |  |  |
| `iconDir` | `'start' \| 'end'` | no |  |  |
| `onClose` | `(e: MouseEvent<HTMLOrSVGElement>) => void` | no |  |  |
| `size` | `'sm' \| 'md'` | no |  |  |
| `state` | `'default' \| 'success' \| 'neutral' \| 'danger' \| 'disabled' \| 'warning' \| 'info'` | no | `'default'` |  |
| `type` | `'opaque' \| 'solid'` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type BadgeState =
  'default' | 'success' | 'neutral' | 'danger' | 'disabled' | 'warning' | 'info';

type BadgeSize = 'sm' | 'md';

type BadgeType = 'opaque' | 'solid';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type HorizontalDirection = 'start' | 'end';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- The content goes in `text`, not in children.
- `dismissible` and `onClose` go together: TypeScript rejects one without the other.
