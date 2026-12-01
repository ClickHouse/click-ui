# Table

> A data table with sortable headers, row selection, row actions and a loading state.

- Import: `import { Table } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Table`
- Family: Display (Storybook `Display/Table`)
- Source: `src/components/Table/Table.tsx`
- Renders these Click UI components: [Checkbox](./checkbox.md), [EllipsisContent](./ellipsis-content.md), [IconButton](./icon-button.md), [Skeleton](./skeleton.md), [Text](./text.md)

## Usage

```tsx
import { Table } from '@clickhouse/click-ui';

const headers = [{ label: 'Name', isSortable: true }, { label: 'Region' }];

const rows = [
  { id: 'svc-1', items: [{ label: 'production' }, { label: 'eu-west-1' }] },
  { id: 'svc-2', items: [{ label: 'staging' }, { label: 'us-east-1' }] },
];

export const Example = () => (
  <Table
    headers={headers}
    rows={rows}
    onSort={(sortDir, header, index) => console.log(sortDir, header.label, index)}
  />
);
```

Data goes in as props: `headers` describes the columns, and each row is `{ id, items }` with one `{ label }` cell per column. `label` can be any node.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `headers` | `readonly TableColumnConfigProps[]` | yes |  |  |
| `rows` | `readonly TableRowType[]` | yes |  |  |
| `isSelectable` | `boolean` | no |  |  |
| `loading` | `boolean` | no |  |  |
| `loadingVariant` | `'spinner' \| 'skeleton'` | no | `'spinner'` | How `loading` is shown: a centered spinner, or placeholder rows. Defaults to `spinner`. |
| `mobileLayout` | `'list' \| 'scroll'` | no | `'list'` |  |
| `noDataMessage` | `ReactNode` | no |  |  |
| `onDelete` | `(item: TableRowType, index: number) => void` | no |  |  |
| `onEdit` | `(item: TableRowType, index: number) => void` | no |  |  |
| `onSelect` | `(selectedValues: SelectReturnValue[]) => void` | no |  |  |
| `onSort` | `SortFn` | no |  |  |
| `resizableColumns` | `boolean` | no |  |  |
| `rowHeight` | `string` | no |  |  |
| `selectedIds` | `readonly (number \| string)[]` | no | `[]` |  |
| `showHeader` | `boolean` | no | `true` |  |
| `size` | `'sm' \| 'md'` | no | `'sm'` |  |
| `skeletonRowCount` | `number` | no | `3` | Number of placeholder rows drawn when `loadingVariant` is `skeleton`. Defaults to 3. |

Also accepts the native attributes of `HTMLTableElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLTableElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
interface TableColumnConfigProps extends HTMLAttributes<HTMLTableCellElement> {
  /** Rendered inside a `<button>` when the column is sortable or has `onClick`, so it must not contain interactive content. */
  label: ReactNode;
  isSortable?: boolean;
  sortDir?: SortDir;
  sortPosition?: HorizontalDirection;
  width?: string;
  overflowMode?: OverflowMode;
  resizable?: boolean;
}

type SortDir = 'asc' | 'desc';

type HorizontalDirection = 'start' | 'end';

type OverflowMode = 'truncated' | 'truncate-middle' | 'wrap';

interface TableRowType extends Omit<
  HTMLAttributes<HTMLTableRowElement>,
  'onSelect' | 'id'
> {
  id: string | number;
  items: TableCellType[];
  isDisabled?: boolean;
  isDeleted?: boolean;
  isActive?: boolean;
  /** only works with <Table isSelectable={true} /> */
  isIndeterminate?: boolean;
}

interface TableCellType extends HTMLAttributes<HTMLTableCellElement> {
  label: ReactNode;
  overflowMode?: OverflowMode;
}

type SortFn = (sortDir: SortDir, header: TableColumnConfigProps, index: number) => void;

type TableLoadingVariant = 'spinner' | 'skeleton';

type TableSize = 'sm' | 'md';

type MobileLayoutProp = 'list' | 'scroll';

type SelectReturnValue = {
  index: number;
  item: TableRowType;
};
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/Table/Table.module.css`), so they are present on the rendered elements:

- `data-mobile-layout` (`list`)

`data-testid` values set by the component: `table-row-delete`, `table-row-edit`.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLTableElement`).

## Common mistakes

- There are no `Table.Row` or `Table.Cell` parts and no children. Build the `headers` and `rows` arrays.
- Every row needs a stable `id`, and `items` must have one entry per header, in the same order.
- The table does not sort or page the rows. `onSort` reports the request; sort `rows` yourself and set `sortDir` on the header.
- `onSelect` only fires with `isSelectable`; keep `selectedIds` in state.
