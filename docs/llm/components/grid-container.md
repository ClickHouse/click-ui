# GridContainer

> A CSS grid layout box with token-based gaps.

- Import: `import { GridContainer } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/GridContainer`
- Family: Layout (Storybook `Layout/GridContainer`)
- Source: `src/components/GridContainer/GridContainer.tsx`

## Usage

```tsx
import { GridContainer, Panel } from '@clickhouse/click-ui';

export const Example = () => (
  <GridContainer
    gridTemplateColumns="repeat(3, 1fr)"
    gap="md"
  >
    <Panel hasBorder>One</Panel>
    <Panel hasBorder>Two</Panel>
    <Panel hasBorder>Three</Panel>
  </GridContainer>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `alignContent` | `'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'start' \| 'stretch' \| 'end' \| 'left' \| 'right'` | no | `'stretch'` |  |
| `alignItems` | `'start' \| 'center' \| 'end' \| 'stretch'` | no | `'stretch'` |  |
| `children` | `React.ReactNode` | no |  | Grid items. |
| `columnGap` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl' \| 'unset'` | no |  |  |
| `component` | `T` | no |  | Element or component to render instead of `div`. |
| `fillWidth` | `boolean` | no | `true` |  |
| `gap` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl' \| 'unset'` | no |  |  |
| `gridAutoColumns` | `string` | no |  |  |
| `gridAutoFlow` | `'row' \| 'column' \| 'row-dense' \| 'column-dense'` | no |  |  |
| `gridAutoRows` | `string` | no |  |  |
| `gridTemplate` | `string` | no |  |  |
| `gridTemplateAreas` | `string` | no |  |  |
| `gridTemplateColumns` | `string` | no |  |  |
| `gridTemplateRows` | `string` | no |  |  |
| `height` | `string` | no |  |  |
| `inline` | `boolean` | no | `false` | Uses `inline-grid` instead of `grid`. |
| `isResponsive` | `boolean` | no | `true` | Collapses to one column on screens up to 768px wide. |
| `justifyContent` | `'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'start' \| 'stretch' \| 'end' \| 'left' \| 'right'` | no | `'stretch'` |  |
| `justifyItems` | `'start' \| 'center' \| 'end' \| 'stretch'` | no | `'stretch'` |  |
| `maxHeight` | `string` | no |  |  |
| `maxWidth` | `string` | no |  |  |
| `minHeight` | `string` | no |  |  |
| `minWidth` | `string` | no |  |  |
| `overflow` | `string` | no |  |  |
| `rowGap` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl' \| 'unset'` | no |  |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type ItemsOptions = 'start' | 'center' | 'end' | 'stretch';

type ContentOptions =
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
  | 'start'
  | 'stretch'
  | 'end'
  | 'left'
  | 'right';

type GapOptions = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'unset';

type FlowOptions = 'row' | 'column' | 'row-dense' | 'column-dense';
```

## Data attributes

No state data attributes.

`data-testid` values set by the component: `grid-container`.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- `gap`, `rowGap` and `columnGap` take token sizes; the `gridTemplate*` props take CSS values.
