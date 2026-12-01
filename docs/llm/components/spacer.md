# Spacer

> Empty vertical space of a token size between two elements.

- Import: `import { Spacer } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Spacer`
- Family: Display (Storybook `Display/Spacer`)
- Source: `src/components/Spacer/Spacer.tsx`

## Usage

```tsx
import { Spacer } from '@clickhouse/click-ui';

export const Example = () => <Spacer size="xxl" />;
```

Example built from the `Playground` story args.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type SizeType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- Inside a `Container` or `Panel`, prefer the `gap` prop.
