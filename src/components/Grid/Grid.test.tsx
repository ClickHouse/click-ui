import { Grid } from '@/components/Grid';
import type { CellProps, GridProps } from '@/components/Grid/types';
import { renderCUI } from '@/utils/test-utils';
import { SelectionFocus } from './types';
import { ReactNode } from 'react';
import { fireEvent } from '@testing-library/dom';
import copyGridElements from './copyGridElements';

vi.mock('./copyGridElements', () => ({
  default: vi.fn().mockResolvedValue(undefined),
}));

const Cell: CellProps = ({ type, rowIndex, columnIndex, isScrolling, ...props }) => {
  let content = `${rowIndex} ${columnIndex} - ${type}`;

  if (rowIndex === 0 && columnIndex === 0) {
    content = `CREATE TABLE random_user_events (
        user_id UInt32,
        event_time DateTime,
        event_type Enum8('click' = 1, 'view' = 2, 'purchase' = 3),
        item_id String,
        price Decimal(10,2),
        quantity UInt16
    ) ENGINE = MergeTree()
    ORDER BY (user_id, event_time)
    PARTITION BY toYYYYMM(event_time)
    SETTINGS index_granularity = 8192;`;
  }

  return (
    <div
      data-scrolling={isScrolling}
      {...props}
      data-testid={`${type}-${rowIndex ?? 'x'}-${columnIndex ?? 'x'}`}
    >
      {content}
    </div>
  );
};
interface Props extends Omit<
  GridProps,
  | 'cell'
  | 'rowCount'
  | 'columnCount'
  | 'columnWidth'
  | 'focus'
  | 'onFocusChange'
  | 'onColumnResize'
> {
  rowCount?: number;
  columnCount?: number;
  columnWidth?: (index: number) => number;
  focus?: SelectionFocus;
  onFocusChange?: (rowIndex: number, columnIndex: number) => void;
  onColumnResize?: () => void;
  rowAutoHeight?: boolean;
}
type AutoSizerModule = typeof import('react-virtualized-auto-sizer');

vi.mock('react-virtualized-auto-sizer', async () => ({
  __esModule: true,
  ...(await vi.importActual<AutoSizerModule>('react-virtualized-auto-sizer')),
  default: vi.fn().mockImplementation(({ children }) => {
    return (children as (size: { width: number; height: number }) => ReactNode)({
      width: 600,
      height: 600,
    });
  }),
}));

describe('Grid', () => {
  const onColumnResizeTestFn = vi.fn();
  const onFocusChangeTestFn = vi.fn();
  const getMenuOptions = vi.fn();
  const columnWidthTestFn = () => {
    return 100;
  };

  const renderGrid = ({
    rowCount = 20,
    columnCount = 20,
    columnWidth,
    onColumnResize,
    focus,
    onFocusChange,
    rowAutoHeight,
    ...props
  }: Props) =>
    renderCUI(
      <Grid
        rowCount={rowCount}
        columnCount={columnCount}
        columnWidth={columnWidth ?? columnWidthTestFn}
        cell={Cell}
        focus={focus ?? { row: 0, column: 0 }}
        onColumnResize={onColumnResize ?? onColumnResizeTestFn}
        onFocusChange={onFocusChange ?? onFocusChangeTestFn}
        getMenuOptions={getMenuOptions}
        rowAutoHeight={rowAutoHeight}
        {...props}
      />
    );

  it('should render', async () => {
    const { queryByTestId, getByText } = renderGrid({});
    const rowNumber = getByText('1');
    expect(rowNumber).not.toBeNull();
    const cell = queryByTestId('row-cell-0-0');
    expect(cell).not.toBeNull();
    const headerCell = queryByTestId('header-cell-x-0');
    expect(headerCell).not.toBeNull();
    const lastCell = queryByTestId('row-cell-0-19');
    expect(lastCell).toBeNull();
    const lastHeaderCell = queryByTestId('header-cell-x-19');
    expect(lastHeaderCell).toBeNull();
  });

  it('should render focused element', () => {
    const { queryByTestId, getByText } = renderGrid({});
    const rowNumber = getByText('1');
    expect(rowNumber).not.toBeNull();
    const cell = queryByTestId('row-cell-0-0');
    expect(cell).not.toBeNull();
    cell && expect(cell.dataset.selected).toEqual('true');
    cell && expect(cell.dataset.focused).toEqual('true');
  });

  it('should set row height to default (33px) when rowAutoHeight is false', async () => {
    const { getByTestId } = renderGrid({
      rowCount: 10,
      columnCount: 10,
      rowAutoHeight: false,
    });

    const cell = getByTestId('row-cell-0-0');

    const computedHeight = window.getComputedStyle(cell).height;
    const heightValue = parseFloat(computedHeight);
    expect(heightValue).toBe(33);
  });

  it('should expand row height to 100% when rowAutoHeight is true', async () => {
    const { getByTestId } = renderGrid({
      rowCount: 1,
      columnCount: 1,
      rowAutoHeight: true,
    });

    const cell = getByTestId('row-cell-0-0');

    const computedHeight = window.getComputedStyle(cell).height;
    expect(computedHeight).toBe('100%');
  });

  it('passes rowStart to the default copy handler', () => {
    vi.mocked(copyGridElements).mockClear();
    const { getByTestId } = renderGrid({
      rowStart: 100,
      rowCount: 3,
      columnCount: 2,
      focus: { row: 100, column: 0 },
    });

    fireEvent.keyDown(getByTestId('grid-outer-element'), {
      key: 'c',
      ctrlKey: true,
    });

    expect(copyGridElements).toHaveBeenCalledWith(
      expect.objectContaining({ rowStart: 100, rowCount: 3, columnCount: 2 })
    );
  });

  it.each([0, 100])(
    'keeps focus on the first row on ArrowUp with rowStart=%i',
    rowStart => {
      const onFocusChange = vi.fn();
      const { getByTestId } = renderGrid({
        rowStart,
        rowCount: 3,
        columnCount: 2,
        focus: { row: rowStart, column: 0 },
        onFocusChange,
      });
      onFocusChange.mockClear();

      fireEvent.keyDown(getByTestId('grid-outer-element'), { key: 'ArrowUp' });

      expect(onFocusChange).toHaveBeenCalled();
      onFocusChange.mock.calls.forEach(call => expect(call).toEqual([rowStart, 0]));
    }
  );

  it.each([0, 100])(
    'does not extend a range above the first row with rowStart=%i',
    rowStart => {
      const onSelect = vi.fn();
      const { getByTestId } = renderGrid({
        rowStart,
        rowCount: 3,
        columnCount: 2,
        focus: { row: rowStart, column: 0 },
        onSelect,
      });

      fireEvent.mouseDown(getByTestId(`row-cell-${rowStart}-1`), {
        buttons: 1,
        shiftKey: true,
      });
      fireEvent.keyDown(getByTestId('grid-outer-element'), {
        key: 'ArrowUp',
        shiftKey: true,
      });

      expect(onSelect).toHaveBeenLastCalledWith(
        expect.objectContaining({ type: 'shiftSelection', event: 'keypress' }),
        expect.objectContaining({
          bounds: { top: rowStart, left: 0, bottom: rowStart, right: 1 },
        }),
        { row: rowStart, column: 0 }
      );
    }
  );

  it.each([0, 100])(
    'extends from the first row after select all with rowStart=%i',
    rowStart => {
      const onSelect = vi.fn();
      const { container, getByTestId } = renderGrid({
        rowStart,
        rowCount: 3,
        columnCount: 2,
        focus: { row: rowStart, column: 0 },
        onSelect,
      });
      const selectedRows = () => onSelect.mock.lastCall?.[1].rows;

      fireEvent.mouseDown(
        container.querySelector('[data-grid-row="-1"][data-grid-column="-1"]')!,
        { buttons: 1 }
      );
      expect(selectedRows()).toEqual(new Set([rowStart, rowStart + 1, rowStart + 2]));

      const grid = getByTestId('grid-outer-element');
      fireEvent.keyDown(grid, { key: 'ArrowDown', shiftKey: true });
      expect(selectedRows()).toEqual(new Set([rowStart, rowStart + 1]));

      fireEvent.keyDown(grid, { key: 'ArrowUp', shiftKey: true });
      fireEvent.keyDown(grid, { key: 'ArrowUp', shiftKey: true });
      expect(selectedRows()).toEqual(new Set([rowStart]));
    }
  );

  it('copies the current selection from the context menu without getMenuOptions', async () => {
    vi.mocked(copyGridElements).mockClear();
    const { getByTestId, findByRole } = renderCUI(
      <Grid
        rowCount={3}
        columnCount={2}
        columnWidth={columnWidthTestFn}
        cell={Cell}
      />
    );

    fireEvent.contextMenu(getByTestId('row-cell-2-1'), { buttons: 2 });
    fireEvent.click(await findByRole('menuitem', { name: 'Copy' }));

    expect(copyGridElements).toHaveBeenCalledWith(
      expect.objectContaining({ focus: { row: 2, column: 1 } })
    );
  });

  it('keeps a selected range when the context menu event reports no buttons', async () => {
    vi.mocked(copyGridElements).mockClear();
    const { getByTestId, findByRole } = renderCUI(
      <Grid
        rowCount={3}
        columnCount={3}
        columnWidth={columnWidthTestFn}
        cell={Cell}
      />
    );

    fireEvent.mouseDown(getByTestId('row-cell-0-0'), { buttons: 1 });
    fireEvent.mouseDown(getByTestId('row-cell-1-1'), { buttons: 1, shiftKey: true });
    fireEvent.contextMenu(getByTestId('row-cell-0-1'), { buttons: 0 });
    fireEvent.click(await findByRole('menuitem', { name: 'Copy' }));

    expect(copyGridElements).toHaveBeenCalledWith(
      expect.objectContaining({
        selection: expect.objectContaining({
          type: 'rectangle',
          bounds: { top: 0, left: 0, bottom: 1, right: 1 },
        }),
      })
    );
  });
});
