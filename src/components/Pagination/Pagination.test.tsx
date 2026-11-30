import { renderCUI } from '@/utils/test-utils';
import { Pagination } from '@/components/Pagination';
import type { PaginationProps } from '@/components/Pagination';
import { fireEvent } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';

describe('Pagination', () => {
  const onChange = vi.fn();
  const renderPagination = (props: PaginationProps) => {
    return renderCUI(<Pagination {...props} />);
  };

  it('render Pagination', () => {
    const { queryByTestId, getByDisplayValue, queryByText } = renderPagination({
      currentPage: 1,
      onChange,
      totalPages: 2,
      rowCount: 200,
      maxRowsPerPageList: [250, 500],
    });
    expect(queryByTestId('prev-btn')).not.toBeNull();
    expect(queryByTestId('next-btn')).not.toBeNull();
    expect(getByDisplayValue('1')).not.toBeNull();
    expect(queryByText('All rows')).not.toBeNull();
    expect(queryByText('200 rows')).not.toBeNull();
  });

  it('disable prev button on first page only', () => {
    const { getByTestId } = renderPagination({
      currentPage: 1,
      onChange,
    });
    const prevBtn = getByTestId('prev-btn');
    expect(prevBtn).toHaveProperty('disabled', true);
  });

  it('disable next button on last page only', () => {
    const { getByTestId } = renderPagination({
      currentPage: 2,
      totalPages: 2,
      onChange,
    });
    const nextBtn = getByTestId('next-btn');
    expect(nextBtn).toHaveProperty('disabled', true);
  });

  it('disable next button when disableNextButton is true', () => {
    const { getByTestId } = renderPagination({
      currentPage: 2,
      totalPages: 3,
      disableNextButton: true,
      onChange,
    });
    const nextBtn = getByTestId('next-btn');
    expect(nextBtn).toHaveProperty('disabled', true);
  });

  it('disable next button on first page if only one page is present', () => {
    const { getByTestId } = renderPagination({
      currentPage: 1,
      totalPages: 1,
      onChange,
    });
    const nextBtn = getByTestId('next-btn');
    expect(nextBtn).toHaveProperty('disabled', true);
  });

  it('should call onChange when input is changed', () => {
    const { getByDisplayValue } = renderPagination({
      currentPage: 1,
      onChange,
    });
    const pageInput = getByDisplayValue('1');
    fireEvent.input(pageInput, {
      target: {
        value: '2',
      },
    });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('should not call onChange when input is less than 1', () => {
    const onChange = vi.fn();
    const { getByDisplayValue } = renderPagination({
      currentPage: 1,
      onChange,
    });
    const pageInput = getByDisplayValue('1');
    fireEvent.input(pageInput, {
      target: {
        value: '0',
      },
    });
    expect(onChange).toHaveBeenCalledTimes(0);
  });

  it('should not call onChange when input is cleared', () => {
    const onChange = vi.fn();
    const { getByDisplayValue } = renderPagination({
      currentPage: 1,
      onChange,
    });
    const pageInput = getByDisplayValue('1');
    fireEvent.input(pageInput, {
      target: {
        value: '',
      },
    });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('should not call onChange when input is greater than totalPages', () => {
    const onChange = vi.fn();
    const { getByDisplayValue } = renderPagination({
      currentPage: 99,
      totalPages: 100,
      onChange,
    });
    const pageInput = getByDisplayValue('99');
    fireEvent.input(pageInput, {
      target: {
        value: '100',
      },
    });
    expect(onChange).toHaveBeenCalledTimes(1);
    fireEvent.input(pageInput, {
      target: {
        value: '101',
      },
    });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('santizes inputs so that decimals become integers', () => {
    const { getByDisplayValue } = renderPagination({
      currentPage: 1,
      onChange,
    });
    const pageInput = getByDisplayValue('1');
    fireEvent.input(pageInput, {
      target: {
        value: '1.3',
      },
    });
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it('should call onPageSizeChange when pageSize option are selected', () => {
    const onPageSizeChange = vi.fn();
    const { getByText } = renderPagination({
      currentPage: 1,
      onChange,
      onPageSizeChange,
      maxRowsPerPageList: [250, 500],
    });
    const selector = getByText('All rows');
    fireEvent.click(selector);
    expect(getByText('250 rows')).not.toBeNull();
    fireEvent.click(getByText('250 rows'));
    expect(onPageSizeChange).toHaveBeenCalledTimes(1);
  });

  it('accepts a readonly maxRowsPerPageList', () => {
    const maxRowsPerPageList = [250, 500] as const;
    const { getByText } = renderPagination({
      currentPage: 1,
      onChange,
      maxRowsPerPageList,
    });
    fireEvent.click(getByText('All rows'));

    expect(getByText('250 rows')).toBeInTheDocument();
    expect(getByText('500 rows')).toBeInTheDocument();
  });

  it('should disable input if the left and right button are disabled', () => {
    const onChange = vi.fn();
    const { getByDisplayValue } = renderPagination({
      currentPage: 1,
      totalPages: 1,
      onChange,
    });
    const pageInput = getByDisplayValue('1');
    expect(pageInput).toHaveProperty('disabled', true);
    fireEvent.input(pageInput, {
      target: {
        value: '2',
      },
    });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("should not show `All rows` in the page sizes if it's disabled", async () => {
    const onPageSizeChange = vi.fn();
    const { getByText, queryByText } = renderPagination({
      currentPage: 1,
      onChange,
      onPageSizeChange,
      maxRowsPerPageList: [250, 500],
      allowAllRows: false,
    });
    expect(queryByText('All rows')).not.toBeInTheDocument();

    await vi.waitFor(() => {
      fireEvent.click(getByText('250 rows'));
      fireEvent.click(getByText('500 rows'));
      expect(onPageSizeChange).toHaveBeenCalledTimes(1);
    });
  });

  it('shows the page number as an input by default', () => {
    const { getByRole } = renderPagination({
      currentPage: 2,
      totalPages: 5,
      onChange,
    });
    expect(getByRole('spinbutton')).toHaveValue(2);
  });

  it('shows the page number as text when pageNumberMode is text', () => {
    const { queryByRole, getByText } = renderPagination({
      currentPage: 2,
      totalPages: 5,
      onChange,
      pageNumberMode: 'text',
    });
    expect(queryByRole('spinbutton')).not.toBeInTheDocument();
    expect(getByText('2')).toHaveTextContent('Page 2');
    expect(getByText('of 5')).toBeInTheDocument();
  });

  it('hides the "Page" label visually so only the number shows', () => {
    const { getByText } = renderPagination({
      currentPage: 2,
      totalPages: 5,
      onChange,
      pageNumberMode: 'text',
    });
    expect(getByText('Page').className).toMatch(/sr-only/);
  });

  it('changes the page with the buttons when pageNumberMode is text', async () => {
    const onChange = vi.fn();
    const { getByTestId } = renderPagination({
      currentPage: 2,
      totalPages: 5,
      onChange,
      pageNumberMode: 'text',
    });

    await userEvent.click(getByTestId('next-btn'));
    await userEvent.click(getByTestId('prev-btn'));

    expect(onChange).toHaveBeenNthCalledWith(1, 3);
    expect(onChange).toHaveBeenNthCalledWith(2, 1);
  });

  describe('accessible names', () => {
    it('names the previous and next buttons', () => {
      const { getByRole } = renderPagination({
        currentPage: 2,
        totalPages: 5,
        onChange,
      });

      expect(getByRole('button', { name: 'Previous page' })).toBeEnabled();
      expect(getByRole('button', { name: 'Next page' })).toBeEnabled();
    });

    it('names the page input by its purpose, not by its value', () => {
      const { getByRole, queryByRole } = renderPagination({
        currentPage: 3,
        totalPages: 5,
        onChange,
      });

      expect(getByRole('spinbutton', { name: 'Current page' })).toHaveValue(3);
      expect(queryByRole('spinbutton', { name: '3' })).not.toBeInTheDocument();
    });

    it('moves between pages from the keyboard', async () => {
      const { getByRole } = renderPagination({
        currentPage: 2,
        totalPages: 5,
        onChange,
      });

      getByRole('button', { name: 'Next page' }).focus();
      await userEvent.keyboard('{Enter}');
      expect(onChange).toHaveBeenLastCalledWith(3);

      getByRole('button', { name: 'Previous page' }).focus();
      await userEvent.keyboard('{Enter}');
      expect(onChange).toHaveBeenLastCalledWith(1);
    });
  });
});
