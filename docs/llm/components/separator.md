# Separator

> A horizontal or vertical dividing line with token-sized space around it.

- Import: `import { Separator } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Separator`
- Family: Display (Storybook `Display/Separator`)
- Source: `src/components/Separator/Separator.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/separator`

## Usage

```tsx
import { Separator } from '@clickhouse/click-ui';

export const Example = () => <Separator size="xs" />;
```

Example built from the `Playground` story args.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | yes |  |  |
| `className` | `string` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no | `'horizontal'` | Which way the line runs. A vertical separator divides items in a row. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

## Data attributes

Click UI's own styles select on these attributes (`src/components/Separator/Separator.module.css`), so they are present on the rendered elements:

- `data-orientation` (`horizontal`, `vertical`)

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `Separator` | `[data-slot="separator"]` | `data-orientation` (`horizontal`, `vertical`) |

## Keyboard and accessibility

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/separator.md`.

## Common mistakes

- `size` is required: it is the space around the line, not its thickness.
