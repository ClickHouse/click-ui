# Title

> A heading (`h1` to `h6`) with token sizes.

- Import: `import { Title } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Title`
- Family: Typography (Storybook `Typography/Title`)
- Source: `src/components/Title/Title.tsx`

## Usage

```tsx
import { Title } from '@clickhouse/click-ui';

export const Example = () => (
  <Title
    type="h2"
    size="lg"
  >
    Service settings
  </Title>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `type` | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | yes |  | The heading level (h1-h6). |
| `align` | `'left' \| 'center' \| 'right'` | no |  | The text alignment of the title. |
| `color` | `'default' \| 'muted'` | no |  | The color variant of the title. |
| `family` | `'product' \| 'brand'` | no |  | The font family to use - product or brand. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | no |  | The font size of the title. |

Also accepts the native attributes of `HTMLHeadingElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLHeadingElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type TitleAlignment = 'left' | 'center' | 'right';

type TitleColor = 'default' | 'muted';

type TitleSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

type TitleFamily = 'product' | 'brand';

type TitleType = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLHeadingElement`).

## Common mistakes

- `type` is required and is the heading level (the element); `size` is the visual size. Choose `type` for the document outline and `size` for the look.
- Titles have no margin. Add space with `Spacer` or a `Container` `gap`.
