# Pagination

> Page navigation with previous and next buttons, a page input and a page-size select.

- Import: `import { Pagination } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Pagination`
- Family: Display (Storybook `Display/Pagination`)
- Source: `src/components/Pagination/Pagination.tsx`
- Renders these Click UI components: [Container](./container.md), [IconButton](./icon-button.md), [NumberField](./number-field.md), [Select](./select.md), [Text](./text.md)

## Usage

```tsx
import { Pagination } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  return (
    <Pagination
      currentPage={page}
      totalPages={12}
      onChange={setPage}
      pageSize={pageSize}
      maxRowsPerPageList={[25, 50, 100]}
      onPageSizeChange={setPageSize}
      rowCount={290}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `currentPage` | `number` | yes |  |  |
| `onChange` | `(pageNumber: number) => void` | yes |  |  |
| `alignItems` | `'start' \| 'center' \| 'end' \| 'stretch'` | no |  |  |
| `allowAllRows` | `boolean` | no | `true` | Adds an "All rows" option to the rows-per-page select. |
| `component` | `'div'` | no |  |  |
| `disableNextButton` | `boolean` | no |  |  |
| `display` | `string` | no |  |  |
| `fillHeight` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no | `true` |  |
| `gap` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no | `'md'` |  |
| `grow` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `isOverflowScroll` | `boolean` | no |  |  |
| `isResponsive` | `boolean` | no |  |  |
| `justifyContent` | `'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'start' \| 'end' \| 'left' \| 'right'` | no |  |  |
| `maxHeight` | `string` | no |  |  |
| `maxRowsPerPageList` | `readonly number[]` | no | `[]` | Options for the rows-per-page select. |
| `maxWidth` | `string` | no |  |  |
| `minHeight` | `string` | no |  |  |
| `minWidth` | `string` | no |  |  |
| `onNextPageClick` | `MouseEventHandler<HTMLButtonElement>` | no |  |  |
| `onPageNumberBlur` | `FocusEventHandler<HTMLInputElement>` | no |  | Not called when `pageNumberMode` is `text`. |
| `onPageNumberFocus` | `FocusEventHandler<HTMLInputElement>` | no |  | Not called when `pageNumberMode` is `text`. |
| `onPageSizeChange` | `(pageNumber: number) => void` | no |  | Called with the new page size. |
| `onPrevPageClick` | `MouseEventHandler<HTMLButtonElement>` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no |  |  |
| `overflow` | `string` | no |  |  |
| `padding` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  |  |
| `pageNumberMode` | `'input' \| 'text'` | no | `'input'` | `text` shows the page number as text, so the page changes only through the previous and next buttons, and `onPageNumberFocus` and `onPageNumberBlur` aren't called. Defaults to `input`. |
| `pageSize` | `number` | no | `-1` |  |
| `rowCount` | `number \| string` | no |  | Total row count, shown as "N rows". |
| `shrink` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `totalPages` | `number` | no |  |  |
| `wrap` | `'nowrap' \| 'wrap' \| 'wrap-reverse'` | no |  |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type PaginationPageNumberMode = 'input' | 'text';

type GapOptions = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type Orientation = 'horizontal' | 'vertical';

type AlignItemsOptions = 'start' | 'center' | 'end' | 'stretch';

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

type PaddingOptions = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type WrapOptions = 'nowrap' | 'wrap' | 'wrap-reverse';
```

## Data attributes

No state data attributes.

`data-testid` values set by the component: `next-btn`, `prev-btn`.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- `onChange` is called with the value, not with a DOM event: `(pageNumber: number) => void`. Write `onChange={setValue}`, not `onChange={e => setValue(e.target.value)}`.
- `currentPage` starts at 1.
- `onChange(pageNumber)` reports a number, not an event.
- It does not slice data. Fetch or slice the rows for the current page yourself.
