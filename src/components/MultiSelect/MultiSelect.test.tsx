import {
  act,
  fireEvent,
  queryByText as queryByTestingText,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Sortable from 'sortablejs';
import { MultiSelect } from '@/components/MultiSelect/MultiSelect';
import type { MultiSelectProps } from '@/components/MultiSelect';
import { ReactNode } from 'react';
import { renderCUI } from '@/utils/test-utils';
import { selectOptions } from '@/components/Select/Select.fixtures';

interface Props extends Omit<MultiSelectProps, 'children' | 'label'> {
  nodata?: ReactNode;
  showSearch?: boolean;
}
describe('MultiSelect', () => {
  beforeAll(() => {
    window.HTMLElement.prototype.scrollIntoView = vi.fn();
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      }
    );
  });
  const renderSelect = (props: Props) => {
    if (props.options) {
      return renderCUI(
        <MultiSelect
          label="Test MultiSelect Label"
          {...props}
        />
      );
    }

    return renderCUI(
      <MultiSelect
        label="Test MultiSelect Label"
        {...props}
      >
        <MultiSelect.Group heading="Group label">
          <MultiSelect.Item value="content0">Content0</MultiSelect.Item>
        </MultiSelect.Group>
        <MultiSelect.Item value="content1">Content1 long text content</MultiSelect.Item>
        <MultiSelect.Item
          value="content2"
          disabled
        >
          Content2
        </MultiSelect.Item>
        <MultiSelect.Item value="content3">Content3</MultiSelect.Item>
        <MultiSelect.Item
          value="content4"
          label="Content4"
        />
      </MultiSelect>
    );
  };

  it('should open select on click', () => {
    const { queryByText } = renderSelect({});
    const selectTrigger = queryByText('Select an option');
    expect(selectTrigger).not.toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);

    expect(queryByText('Content0')).not.toBeNull();
  });

  it('should prioritize external value over internal state', () => {
    const onSelect = vi.fn();
    const { queryByText, getByTestId, getByText } = renderSelect({
      value: ['content0', 'content1'],
      onSelect,
    });
    const selectTrigger = getByTestId('select-trigger');
    expect(selectTrigger).not.toBeNull();
    expect(queryByTestingText(selectTrigger, 'Content0')).not.toBeNull();
    expect(
      queryByTestingText(selectTrigger, 'Content1 long text content')
    ).not.toBeNull();
    expect(queryByTestingText(selectTrigger, 'Content3')).toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);

    expect(queryByText('Content3')).not.toBeNull();
    act(() => {
      getByText('Content3').click();
    });
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(queryByTestingText(selectTrigger, 'Content3')).toBeNull();
  });

  it('should react to external value change', () => {
    const { getByTestId, rerender } = renderCUI(
      <MultiSelect
        value={['content0', 'content1']}
        options={selectOptions}
      />
    );
    const selectTrigger = getByTestId('select-trigger');
    expect(selectTrigger).not.toBeNull();
    expect(queryByTestingText(selectTrigger, 'Content0')).not.toBeNull();
    expect(
      queryByTestingText(selectTrigger, 'Content1 long text content')
    ).not.toBeNull();
    rerender(
      <MultiSelect
        value={['content0', 'content3']}
        options={selectOptions}
      />
    );
    expect(queryByTestingText(selectTrigger, 'Content0')).not.toBeNull();
    expect(queryByTestingText(selectTrigger, 'Content1 long text content')).toBeNull();
    expect(queryByTestingText(selectTrigger, 'Content3')).not.toBeNull();
  });

  it('shuold fall back to placeholder if value changes to undefined', () => {
    const { getByTestId, rerender } = renderCUI(
      <MultiSelect
        value={['content0', 'content1']}
        placeholder="noop"
        options={selectOptions}
      />
    );
    const selectTrigger = getByTestId('select-trigger');
    expect(selectTrigger).not.toBeNull();
    expect(queryByTestingText(selectTrigger, 'noop')).toBeNull();
    rerender(
      <MultiSelect
        value={undefined}
        placeholder="noop"
        options={selectOptions}
      />
    );
    expect(queryByTestingText(selectTrigger, 'noop')).not.toBeNull();
  });

  it('should respect given defaultValue in select', () => {
    const { getByTestId } = renderSelect({
      defaultValue: ['content0', 'content2'],
    });
    const selectTrigger = getByTestId('select-trigger');
    expect(selectTrigger).not.toBeNull();
    expect(queryByTestingText(selectTrigger, 'Content0')).not.toBeNull();
    expect(queryByTestingText(selectTrigger, 'Content2')).not.toBeNull();
  });

  it('should show error', () => {
    const { queryByText } = renderSelect({
      error: 'Select Error',
    });
    expect(queryByText('Select an option')).not.toBeNull();
    expect(queryByText('Select Error')).not.toBeNull();
  });

  it('should not open disabled select on click', () => {
    const { queryByText } = renderSelect({
      disabled: true,
    });
    const selectTrigger = queryByText('Select an option');
    expect(selectTrigger).not.toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);

    expect(queryByText('Content0')).toBeNull();
  });

  it('should close select on clicking outside content', () => {
    const { queryByText } = renderSelect({});
    const selectTrigger = queryByText('Select an option');
    expect(selectTrigger).not.toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);

    expect(queryByText('Content0')).not.toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);
    expect(queryByText('Content0')).toBeNull();
  });

  it('should close select on selecting item', () => {
    const { queryByText, getByTestId } = renderSelect({});
    const selectTrigger = queryByText('Select an option');
    expect(selectTrigger).not.toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);

    const item = queryByText('Content0');
    expect(item).not.toBeNull();
    item && fireEvent.click(item);
    expect(item).not.toBeNull();
    expect(getByTestId('select-trigger')).toHaveTextContent('Content0');
  });

  it('should not close select on selecting diabled item', () => {
    const { queryByText } = renderSelect({});
    const selectTrigger = queryByText('Select an option');
    expect(selectTrigger).not.toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);

    const item = queryByText('Content4');
    expect(item).not.toBeNull();
    item && fireEvent.click(item);
    expect(item).not.toBeNull();
    expect(queryByText('Content1 long text content')).not.toBeNull();
  });

  it('should render options', () => {
    const { queryByText, getByTestId } = renderSelect({
      options: selectOptions,
    });
    const selectTrigger = queryByText('Select an option');
    expect(selectTrigger).not.toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);

    const item = queryByText('Content0');
    expect(item).not.toBeNull();
    item && fireEvent.click(item);
    expect(item).not.toBeNull();
    expect(getByTestId('select-trigger')).toHaveTextContent('Content0');
  });

  it('accepts readonly options and value', () => {
    const onSelect = vi.fn();
    const options = [
      { heading: 'Group label', options: [{ label: 'Content0', value: 'content0' }] },
      { label: 'Content1', value: 'content1' },
    ] as const;
    const value = ['content0'] as const;
    const { getByTestId, getByText } = renderSelect({ options, value, onSelect });
    fireEvent.click(getByTestId('select-trigger'));
    fireEvent.click(getByText('Content1'));

    expect(onSelect).toHaveBeenCalledWith(['content0', 'content1'], undefined, undefined);
  });

  it('keeps the badge "x" out of the focus order inside the trigger button', () => {
    const { getByTestId } = renderSelect({ value: ['content0', 'content1'] });

    // A button may not contain a focusable element; the listbox options are the
    // keyboard path for removing a value.
    expect(getByTestId('select-trigger').querySelector('button, [tabindex]')).toBeNull();
  });

  it('removes a value from its badge "x" and keeps focus on the trigger', async () => {
    const onSelect = vi.fn();
    const { getByTestId } = renderSelect({ value: ['content0', 'content1'], onSelect });
    const selectTrigger = getByTestId('select-trigger');

    const badgeContent = within(selectTrigger)
      .getByText('Content0')
      .closest('[data-testid$="badge-content"]');
    await userEvent.click(badgeContent?.lastElementChild as HTMLElement);

    expect(onSelect).toHaveBeenCalledWith(['content1'], undefined, undefined);
    expect(selectTrigger).toHaveFocus();
  });

  it('reorders chips into a new array and leaves the value prop untouched', () => {
    const onSelect = vi.fn();
    const value = Object.freeze(['content0', 'content1', 'content3'] as const);
    const { getByTestId } = renderSelect({ value, onSelect, sortable: true });

    // jsdom can't run a SortableJS drag, so call the onEnd handler react-sortablejs registers.
    let list: HTMLElement | null = within(getByTestId('select-trigger')).getByText(
      'Content0'
    );
    while (list && !Sortable.get(list)) {
      list = list.parentElement;
    }
    const onEnd = list ? Sortable.get(list)?.option('onEnd') : undefined;
    expect(onEnd).toBeTypeOf('function');

    act(() => {
      onEnd?.({ oldDraggableIndex: 0, newDraggableIndex: 2 } as Sortable.SortableEvent);
    });

    expect(onSelect).toHaveBeenCalledWith(
      ['content3', 'content1', 'content0'],
      undefined,
      undefined
    );
    expect(onSelect.mock.calls[0][0]).not.toBe(value);
  });

  describe('onSearch enabled', () => {
    it('on open show all options', () => {
      const { queryByText } = renderSelect({
        showSearch: true,
      });
      const selectTrigger = queryByText('Select an option');
      expect(selectTrigger).not.toBeNull();
      selectTrigger && fireEvent.click(selectTrigger);

      expect(queryByText('Content0')).toBeVisible();
      expect(queryByText('Content1 long text content')).toBeVisible();
      expect(queryByText('Content2')).toBeVisible();
      expect(queryByText('Content3')).toBeVisible();
      expect(queryByText('Content4')).toBeVisible();
    });

    it('filter by text', () => {
      const { queryByText, getByTestId } = renderSelect({
        showSearch: true,
      });
      const selectTrigger = queryByText('Select an option');
      expect(selectTrigger).not.toBeNull();
      selectTrigger && fireEvent.click(selectTrigger);

      expect(queryByText('Group label')).toBeVisible();
      expect(queryByText('Content0')).toBeVisible();
      expect(queryByText('Content1 long text content')).toBeVisible();
      expect(queryByText('Content2')).toBeVisible();
      expect(queryByText('Content3')).toBeVisible();
      expect(queryByText('Content4')).toBeVisible();
      fireEvent.change(getByTestId('select-search-input'), {
        target: { value: 'content2' },
      });
      expect(queryByText('Content2')).toBeVisible();
      expect(queryByText('Content1 long text content')).not.toBeVisible();
      expect(queryByText('Group label')).not.toBeVisible();
    });

    it('filter by text in options', () => {
      const { queryByText, getByTestId } = renderSelect({
        options: selectOptions,
        showSearch: true,
      });
      const selectTrigger = queryByText('Select an option');
      expect(selectTrigger).not.toBeNull();
      selectTrigger && fireEvent.click(selectTrigger);

      expect(queryByText('Group label')).toBeVisible();
      expect(queryByText('Content0')).toBeVisible();
      expect(queryByText('Content1 long text content')).toBeVisible();
      expect(queryByText('Content2')).toBeVisible();
      expect(queryByText('Content3')).toBeVisible();
      expect(queryByText('Content4')).toBeVisible();
      fireEvent.change(getByTestId('select-search-input'), {
        target: { value: 'content2' },
      });
      expect(queryByText('Content2')).toBeVisible();
      expect(queryByText('Content1 long text content')).not.toBeVisible();
      expect(queryByText('Group label')).not.toBeVisible();
    });

    it('on clear show all data', () => {
      const { queryByText, getByTestId } = renderSelect({
        showSearch: true,
      });
      const selectTrigger = queryByText('Select an option');
      expect(selectTrigger).not.toBeNull();
      selectTrigger && fireEvent.click(selectTrigger);

      const selectInput = getByTestId('select-search-input');
      fireEvent.change(selectInput, {
        target: { value: 'content2' },
      });
      expect(queryByText('Content2')).toBeVisible();
      expect(queryByText('Content1 long text content')).not.toBeVisible();
      expect(queryByText('Group label')).not.toBeVisible();
      fireEvent.click(getByTestId('select-search-close'));
      expect(queryByText('Group label')).toBeVisible();
      expect(queryByText('Content0')).toBeVisible();
      expect(queryByText('Content1 long text content')).toBeVisible();
      expect(queryByText('Content2')).toBeVisible();
      expect(queryByText('Content3')).toBeVisible();
      expect(queryByText('Content4')).toBeVisible();
      expect(document.activeElement).toBe(selectInput);
    });
    it('on no options available show no data', () => {
      const { queryByText, getByTestId } = renderSelect({
        showSearch: true,
      });
      const selectTrigger = queryByText('Select an option');
      expect(selectTrigger).not.toBeNull();
      selectTrigger && fireEvent.click(selectTrigger);

      fireEvent.change(getByTestId('select-search-input'), {
        target: { value: 'nodata' },
      });
      expect(queryByText('Content2')).not.toBeVisible();
      expect(queryByText('Content1 long text content')).not.toBeVisible();
      expect(queryByText('Group label')).not.toBeVisible();
      const btn = queryByText(/No Options found/i);
      expect(btn).not.toBeNull();
      btn && fireEvent.click(btn);
      expect(btn).not.toBeNull();
    });
    it('on no options available show no custom data', () => {
      const onClick = vi.fn();
      const { queryByText, getByTestId } = renderSelect({
        showSearch: true,
        allowCreateOption: true,
        onSelect: onClick,
        customText: 'No Field found {search}',
      });
      const selectTrigger = queryByText('Select an option');
      expect(selectTrigger).not.toBeNull();
      selectTrigger && fireEvent.click(selectTrigger);

      fireEvent.change(getByTestId('select-search-input'), {
        target: { value: 'nodata' },
      });
      expect(queryByText('Content2')).not.toBeVisible();
      expect(queryByText('Content1 long text content')).not.toBeVisible();
      expect(queryByText('Group label')).not.toBeVisible();
      const btn = queryByText(/No Field found/i);
      expect(btn).not.toBeNull();
      btn && fireEvent.click(btn);
      expect(onClick).toHaveBeenCalledTimes(1);
      expect(getByTestId('select-trigger')).toHaveTextContent('nodata');
    });
  });
});
