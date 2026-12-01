# Panel

> A surface with a background, optional border and shadow, and padding.

- Import: `import { Panel } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Panel`
- Family: Display (Storybook `Display/Panel`)
- Source: `src/components/Panel/Panel.tsx`

## Usage

```tsx
import { Panel, Text, Title } from '@clickhouse/click-ui';

export const Example = () => (
  <Panel
    hasBorder
    orientation="vertical"
    alignItems="start"
    padding="md"
    gap="sm"
  >
    <Title type="h3">Usage</Title>
    <Text color="muted">12 GB of 50 GB</Text>
  </Panel>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `alignItems` | `'start' \| 'center' \| 'end'` | no | `'center'` |  |
| `children` | `ReactNode` | no |  |  |
| `color` | `'default' \| 'muted' \| 'transparent'` | no |  |  |
| `cursor` | `CursorOptions` | no |  |  |
| `fillHeight` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no |  |  |
| `gap` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | no |  |  |
| `hasBorder` | `boolean` | no |  |  |
| `hasShadow` | `boolean` | no |  |  |
| `height` | `string` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no | `'horizontal'` |  |
| `padding` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | no |  |  |
| `radii` | `'none' \| 'sm' \| 'md' \| 'lg'` | no | `'sm'` |  |
| `width` | `string` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type PanelColor = 'default' | 'muted' | 'transparent';

type CursorOptions = /* 36 string literals, such as 'alias', 'all-scroll', 'auto' */;

type PanelPadding = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

type Orientation = 'horizontal' | 'vertical';

type PanelRadii = 'none' | 'sm' | 'md' | 'lg';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- `orientation` defaults to `horizontal` and `alignItems` to `center`; set both for a normal stacked card.
