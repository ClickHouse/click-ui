# Grid

> A virtualized spreadsheet-like data grid with cell selection, copy and column resize.

- Import: `import { Grid } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Grid`
- Family: Display (Storybook `Display/Grid`)
- Source: `src/components/Grid/Grid.tsx`
- Renders these Click UI components: [ContextMenu](./context-menu.md)

## Usage

```tsx
import { Grid } from '@clickhouse/click-ui';
import type { CellProps } from '@clickhouse/click-ui';

const Cell: CellProps = ({
  type,
  rowIndex,
  columnIndex,
  isScrolling,
  width,
  ...props
}) => (
  <div {...props}>
    {type === 'header-cell' ? `Column ${columnIndex}` : `${rowIndex}:${columnIndex}`}
  </div>
);

export const Example = () => (
  <div style={{ height: 300 }}>
    <Grid
      cell={Cell}
      rowCount={100}
      columnCount={5}
      columnWidth={() => 120}
    />
  </div>
);
```

The grid fills its parent, so the parent needs a height. `cell` is one component that renders both header cells (`type === 'header-cell'`) and body cells.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `cell` | `CellProps` | yes |  |  |
| `columnCount` | `number` | yes |  | Number of columns in the grid. Note that only a few columns will be rendered and displayed at a time. Native attribute. |
| `rowCount` | `number` | yes |  | Number of rows in the grid. Note that only a few rows will be rendered and displayed at a time. Native attribute. |
| `autoFocus` | `boolean` | no |  |  |
| `autoHeight` | `boolean` | no | `false` |  |
| `columnWidth` | `(index: number) => number` | no |  |  |
| `focus` | `SelectionFocus` | no |  |  |
| `forwardedGridRef` | `MutableRefObject<VariableSizeGrid>` | no |  |  |
| `getMenuOptions` | `( selection: SelectedRegion, focus: SelectionFocus ) => GridContextMenuItemProps[]` | no |  |  |
| `headerHeight` | `number` | no | `33` |  |
| `onColumnResize` | `(columnIndex: number, newWidth: number) => void` | no |  |  |
| `onContextMenu` | `MouseEventHandler<HTMLDivElement>` | no |  |  |
| `onCopy` | `(selection: SelectedRegion, focus: SelectionFocus) => void \| Promise<void>` | no |  |  |
| `onCopyCallback` | `(copied: boolean) => void` | no |  |  |
| `onFocusChange` | `(rowIndex: number, columnIndex: number) => void` | no |  |  |
| `onKeyDown` | `KeyboardEventHandler<HTMLDivElement>` | no |  |  |
| `onMouseDown` | `MouseEventHandler<HTMLDivElement>` | no |  |  |
| `onMouseMove` | `MouseEventHandler<HTMLDivElement>` | no |  |  |
| `onSelect` | `onSelectFn` | no |  |  |
| `rounded` | `'none' \| 'lg' \| 'md' \| 'sm'` | no | `'none'` |  |
| `rowAutoHeight` | `boolean` | no |  |  |
| `rowHeight` | `number` | no | `33` |  |
| `rowStart` | `number` | no | `0` |  |
| `selection` | `SelectedRegion` | no |  |  |
| `showBorder` | `boolean` | no | `false` |  |
| `showHeader` | `boolean` | no | `true` |  |
| `showRowNumber` | `boolean` | no | `true` |  |
| `showToast` | `boolean` | no |  |  |
| `useIsScrolling` | `boolean` | no | `true` | Adds an additional isScrolling parameter to the children render function. This parameter can be used to show a placeholder row or column while the list is being scrolled. Note that using this parameter will result in an additional render call after scrolling has stopped (when isScrolling changes from true to false). Native attribute. |

`ref` points at `HTMLDivElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type RoundedType = 'none' | 'lg' | 'md' | 'sm';

type SelectionFocus = { row: number; column: number };

type CellProps = ComponentType<CellComponentProps>;

type CellComponentProps = CellHeaderProps | CellBodyProps;

interface CellHeaderProps extends CellCommonProps {
  rowIndex?: never;
  type: 'header-cell';
  width: number;
}

interface CellBodyProps extends CellCommonProps {
  rowIndex: number;
  type: 'row-cell';
  width: number;
}

type onSelectFn = (
  action: SelectionAction,
  selction: SelectedRegion,
  focus: SelectionFocus
) => void;

type SelectionAction =
  AllSelection | CellSelectionAction | ColumnSelectionAction | RowSelectionAction;

interface AllSelection {
  type: 'all';
  event?: KeyEventType;
}

interface CellSelectionAction {
  type: 'normal' | 'shiftSelection';
  row: number;
  column: number;
  event?: KeyEventType;
}

interface ColumnSelectionAction {
  type: 'columnSelection' | 'shiftColumnSelection' | 'ctrlColumnSelection';
  column: number;
  event?: KeyEventType;
}

interface RowSelectionAction {
  type: 'rowSelection' | 'shiftRowSelection' | 'ctrlRowSelection';
  row: number;
  event?: KeyEventType;
}

type SelectedRegion =
  EmptySelection | RowsSelection | ColumnsSelection | RectangleSelection;

interface EmptySelection {
  type: 'empty';
}

interface RowsSelection {
  type: 'rows';
  rows: Set<number>;
  anchorRow: number;
}

interface ColumnsSelection {
  type: 'columns';
  columns: Set<number>;
  anchorColumn: number;
}

interface RectangleSelection {
  type: 'rectangle';
  bounds: Rectangle;
  anchor: SelectionPos;
}

interface GridContextMenuItemProps extends Omit<ContextMenuItemProps, 'children'> {
  label: ReactNode;
}

interface ContextMenuItemProps extends Omit<
  StaticStyling<ComponentProps<typeof MenuItem>>,
  'label'
> {
  icon?: IconName;
  iconDir?: HorizontalDirection;
  type?: 'default' | 'danger';
  /** Text that typeahead matches, when the content is not plain text. */
  textValue?: string;
}

type StaticStyling<P> = Omit<P, 'className' | 'style' | 'children' | 'render'> & {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type HorizontalDirection = 'start' | 'end';
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/Grid/ColumnResizer.module.css`, `src/components/Grid/Grid.module.css`, `src/components/Grid/Header.module.css`, `src/components/Grid/RowNumberColumn.module.css`, `src/components/Grid/StyledCell.module.css`), so they are present on the rendered elements:

- `data-align` (`right`)
- `data-grid-column` (`-1`)
- `data-grid-row` (`-1`)
- `data-resize`

`data-testid` values set by the component: `grid-outer-element`.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- For a normal table of records with sorting and row actions use `Table`. `Grid` is for large, spreadsheet-like data.
- Spread the remaining props onto the cell element; they carry the selection and focus attributes.
