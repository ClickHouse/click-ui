# Text

> Body text with token sizes, weights and colors.

- Import: `import { Text } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Text`
- Family: Typography (Storybook `Typography/Text`)
- Source: `src/components/Text/Text.tsx`

## Usage

```tsx
import { Text } from '@clickhouse/click-ui';

export const Example = () => (
  <Text
    size="md"
    color="muted"
  >
    Billing is calculated at the end of each month.
  </Text>
);
```

It renders a `<p>` by default. Use `component="span"` for text inside another paragraph or a flex row.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  | The text content to display. |
| `align` | `'left' \| 'center' \| 'right'` | no |  | The text alignment. |
| `className` | `string` | no |  | Additional CSS class name. |
| `color` | `'default' \| 'muted' \| 'danger' \| 'disabled' \| 'warning'` | no |  | The text color variant. |
| `component` | `T` | no |  | Custom component to render as. |
| `fillWidth` | `boolean` | no |  | Whether the text should fill the full width of its container. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | no |  | The font size of the text. |
| `weight` | `'normal' \| 'medium' \| 'semibold' \| 'bold' \| 'mono'` | no |  | The font weight of the text. |
| `wrap` | `'wrap' \| 'nowrap' \| 'break-word' \| 'break-all'` | no |  | Text wrapping, unset by default - inherits from parent. |

## Types

Types the props above refer to, as declared in the source:

```ts
type TextAlignment = 'left' | 'center' | 'right';

type TextColor = 'default' | 'muted' | 'danger' | 'disabled' | 'warning';

type TextSize = 'xs' | 'sm' | 'md' | 'lg';

type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold' | 'mono';

type TextWrap = 'wrap' | 'nowrap' | 'break-word' | 'break-all';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- Use `Text` instead of a `p` or `span` with custom font CSS. For headings use `Title`.
- `color` is one of the listed names, not a CSS color.
