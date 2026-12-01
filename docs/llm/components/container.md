# Container

> A flexbox layout box: direction, gap, padding and alignment from design tokens.

- Import: `import { Container } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Container`
- Family: Layout (Storybook `Layout/Container`)
- Source: `src/components/Container/Container.tsx`

## Usage

```tsx
import { Button, Container } from '@clickhouse/click-ui';

export const Example = () => (
  <Container
    orientation="horizontal"
    gap="md"
    padding="lg"
    justifyContent="end"
  >
    <Button
      type="secondary"
      label="Cancel"
    />
    <Button label="Save" />
  </Container>
);
```

Render another element with `component`: `<Container component="section">`. The props of that element are then accepted too.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `alignItems` | `'start' \| 'center' \| 'end' \| 'stretch'` | no |  |  |
| `children` | `React.ReactNode` | no |  |  |
| `component` | `T` | no |  |  |
| `display` | `string` | no | `'flex'` |  |
| `fillHeight` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no | `true` |  |
| `gap` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no | `'none'` |  |
| `grow` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `isOverflowScroll` | `boolean` | no |  |  |
| `isResponsive` | `boolean` | no | `true` |  |
| `justifyContent` | `'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'start' \| 'end' \| 'left' \| 'right'` | no | `'start'` |  |
| `maxHeight` | `string` | no |  |  |
| `maxWidth` | `string` | no |  |  |
| `minHeight` | `string` | no |  |  |
| `minWidth` | `string` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no | `'horizontal'` |  |
| `overflow` | `string` | no |  |  |
| `padding` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no | `'none'` |  |
| `shrink` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `wrap` | `'nowrap' \| 'wrap' \| 'wrap-reverse'` | no | `'nowrap'` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type AlignItemsOptions = 'start' | 'center' | 'end' | 'stretch';

type GapOptions = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type GrowShrinkOptions = '0' | '1' | '2' | '3' | '4' | '5' | '6';

type JustifyContentOptions =
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
  | 'start'
  | 'end'
  | 'left'
  | 'right';

type Orientation = 'horizontal' | 'vertical';

type PaddingOptions = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type WrapOptions = 'nowrap' | 'wrap' | 'wrap-reverse';
```

## Data attributes

No state data attributes.

`data-testid` values set by the component: `container`.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- Use `Container` instead of a `div` with custom flex CSS. `gap` and `padding` take token sizes (`'sm'`, `'md'`, …), not CSS lengths.
- `orientation="horizontal"` is the default (a row). `fillWidth` defaults to `true`.
- For a CSS grid use `GridContainer`.
