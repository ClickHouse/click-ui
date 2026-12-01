# BigStat

> A large number or value with a label, for dashboards.

- Import: `import { BigStat } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/BigStat`
- Family: Display (Storybook `Display/Big Stat`)
- Source: `src/components/BigStat/BigStat.tsx`

## Usage

```tsx
import { BigStat } from '@clickhouse/click-ui';

export const Example = () => (
  <BigStat
    label="Percentage complete"
    title="100%"
    maxWidth="300px"
  />
);
```

Example built from the `Playground` story args.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `label` | `React.ReactNode` | yes | `'Label'` |  |
| `title` | `React.ReactNode` | yes | `'Title'` |  |
| `error` | `boolean` | no | `false` |  |
| `fillWidth` | `boolean` | no | `false` |  |
| `height` | `string` | no | `'6rem'` |  |
| `maxWidth` | `string` | no |  |  |
| `order` | `'titleTop' \| 'titleBottom'` | no | `'titleTop'` |  |
| `size` | `'sm' \| 'lg'` | no | `'lg'` |  |
| `spacing` | `'sm' \| 'lg'` | no | `'sm'` |  |
| `state` | `'default' \| 'muted'` | no | `'default'` |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type bigStatOrder = 'titleTop' | 'titleBottom';

type bigStatSize = 'sm' | 'lg';

type bigStatSpacing = 'sm' | 'lg';

type bigStatState = 'default' | 'muted';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).
