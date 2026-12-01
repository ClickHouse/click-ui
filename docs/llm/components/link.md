# Link

> A text link, optionally with an icon; can render as a router link.

- Import: `import { Link } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Link`
- Family: Typography (Storybook `Typography/Link`)
- Source: `src/components/Link/Link.tsx`

## Usage

```tsx
import { Link } from '@clickhouse/click-ui';

export const Example = () => <Link href="https://www.google.com">Try me!</Link>;
```

Example built from the `Playground` story args.

Render a router link with `component`: `<Link component={RouterLink} to="/settings">Settings</Link>`. The props of that component are then accepted.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `React.ReactNode` | no |  | Link text. |
| `component` | `T` | no |  | Element or component to render instead of `a`. |
| `icon` | `IconName` | no |  | Icon shown after the text. |
| `onClick` | `ReactEventHandler` | no |  |  |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | no | `'md'` |  |
| `weight` | `'normal' \| 'medium' \| 'semibold' \| 'bold' \| 'mono'` | no | `'normal'` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type TextSize = 'xs' | 'sm' | 'md' | 'lg';

type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold' | 'mono';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- Without `href` (or a `component` that navigates) it is not keyboard reachable. For an action use `Button` with `type="empty"`.
