# Skeleton

> A placeholder shown while content loads: lines of text or a rectangle.

- Import: `import { Skeleton } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Skeleton`
- Family: Display (Storybook `Display/Skeleton`)
- Source: `src/components/Skeleton/Skeleton.tsx`

## Usage

```tsx
import { Skeleton } from '@clickhouse/click-ui';

export const Example = () => <Skeleton size="md" />;
```

Example built from the `Playground` story args.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `height` | `string` | no |  | Any CSS height (`4rem`, `var(--…)`). Defaults to filling the parent. |
| `lines` | `number` | no | `1` | Number of lines. The last of several lines is 75% wide. Defaults to 1. |
| `shape` | `'rectangle' \| 'text'` | no | `'text'` | Defaults to `text`. |
| `size` | `'sm' \| 'md'` | no | `md` | Matches `Text` of the same size: each line is as tall as a line of that text. Defaults to `md`. |
| `width` | `string` | no |  | Any CSS width (`60%`, `6rem`, `var(--…)`). Defaults to filling the parent. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type SkeletonSize = 'sm' | 'md';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).
