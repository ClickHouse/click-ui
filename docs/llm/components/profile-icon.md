# ProfileIcon

> The user silhouette icon as a standalone component.

- Import: `import { ProfileIcon } from '@clickhouse/click-ui';`
- Family: Assets
- Source: `src/components/Assets/Icons/User.tsx`

## Usage

```tsx
import { ProfileIcon } from '@clickhouse/click-ui';

export const Example = () => <ProfileIcon aria-hidden />;
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `theme` | `'dark' \| 'light'` | no |  |  |

Also accepts the native attributes of `SVGElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type ThemeName = 'dark' | 'light';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`SVGElement`).

## Common mistakes

- It is the same artwork as `<Icon name="user" />`; prefer `Icon`. For a person with a name or photo use `Avatar`.
