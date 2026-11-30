# Avatar

> A user's image, or their initials when there is no image.

- Import: `import { Avatar } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Avatar`
- Family: Display (Storybook `Display/Avatar`)
- Source: `src/components/Avatar/Avatar.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/avatar`

## Usage

```tsx
import { Avatar } from '@clickhouse/click-ui';

export const Example = () => <Avatar text="CM" />;
```

Example built from the `Playground` story args.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | `string` | yes |  |  |
| `className` | `string` | no |  |  |
| `src` | `string` | no |  |  |
| `srcSet` | `string` | no |  |  |
| `textSize` | `'md' \| 'sm'` | no | `'sm'` |  |

Also accepts the native attributes of `HTMLSpanElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLSpanElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type TextSize = 'md' | 'sm';
```

## Data attributes

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `Avatar` | `[data-slot="avatar"]` | `data-loading-status` (`idle`, `loading`, `loaded`, `error`) |
| `AvatarImage` | `[data-slot="avatar-image"]` | `data-loading-status` (`idle`, `loading`, `loaded`, `error`) |
| `AvatarFallback` | `[data-slot="avatar-fallback"]` | `data-loading-status` (`idle`, `loading`, `loaded`, `error`) |

## Keyboard and accessibility

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/avatar.md`.

## Common mistakes

- `text` is required even with `src`: it is the fallback when the image fails.
