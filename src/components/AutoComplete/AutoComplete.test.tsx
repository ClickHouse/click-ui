import { act, fireEvent } from '@testing-library/react';
import { AutoComplete } from '@/components/AutoComplete';
import type { AutoCompleteProps } from '@/components/AutoComplete';
import { renderCUI } from '@/utils/test-utils';
import { selectOptions } from '@/components/Select/Select.fixtures';

describe('AutoComplete', () => {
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
  const renderAutocomplete = (props: Omit<AutoCompleteProps, 'label' | 'children'>) => {
    if (props.options) {
      return renderCUI(
        <AutoComplete
          label="Test Select Label"
          {...props}
          children={undefined}
        />
      );
    }

    return renderCUI(
      <AutoComplete
        label="Test Select Label"
        {...props}
        options={undefined}
      >
        <AutoComplete.Group heading="Group label">
          <AutoComplete.Item value="content0">Content0</AutoComplete.Item>
        </AutoComplete.Group>
        <AutoComplete.Item value="content1">Content1 long text content</AutoComplete.Item>
        <AutoComplete.Item
          value="content2"
          disabled
        >
          Content2
        </AutoComplete.Item>
        <AutoComplete.Item value="content3">Content3</AutoComplete.Item>
        <AutoComplete.Item
          value="content4"
          label="Content4"
        />
      </AutoComplete>
    );
  };

  it('should open select on click', () => {
    const { queryByText, getByPlaceholderText } = renderAutocomplete({});
    const trigger = getByPlaceholderText('Search');
    expect(trigger).not.toBeNull();
    trigger && fireEvent.click(trigger);

    expect(queryByText('Content0')).not.toBeNull();
  });

  it('should show error', () => {
    const { queryByText, getByPlaceholderText } = renderAutocomplete({
      error: 'Select Error',
    });
    expect(getByPlaceholderText('Search')).not.toBeNull();
    expect(queryByText('Select Error')).not.toBeNull();
  });

  it('should not open disabled select on click', () => {
    const { queryByText, getByPlaceholderText } = renderAutocomplete({
      disabled: true,
    });
    const trigger = getByPlaceholderText('Search');
    expect(trigger).not.toBeNull();
    trigger && fireEvent.click(trigger);

    expect(queryByText('Content0')).toBeNull();
  });

  it('should close autocomplete when focus is on outside content', () => {
    const onOpenChange = vi.fn();
    const { queryByText, getByPlaceholderText } = renderAutocomplete({
      onOpenChange,
    });
    const trigger = getByPlaceholderText('Search');
    expect(trigger).not.toBeNull();
    trigger && fireEvent.click(trigger);

    expect(queryByText('Content0')).not.toBeNull();
    fireEvent.focus(document.body);
    expect(onOpenChange).toHaveBeenCalledTimes(2);
    expect(queryByText('Content0')).toBeNull();
  });

  it('should always respect given value in select', () => {
    const onSelect = vi.fn();
    const { queryByText, getByTestId, getByText } = renderAutocomplete({
      value: 'content0',
      onSelect,
    });
    const trigger = getByTestId('autocomplete-trigger');
    expect(trigger).not.toBeNull();
    trigger && fireEvent.click(trigger);

    expect(queryByText('Content3')).not.toBeNull();
    act(() => {
      getByText('Content3').click();
    });
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('should render options', () => {
    const { queryByText, getByPlaceholderText } = renderAutocomplete({
      options: selectOptions,
    });
    const trigger = getByPlaceholderText('Search');
    expect(trigger).not.toBeNull();
    trigger && fireEvent.click(trigger);

    const item = queryByText('Content0');
    expect(item).not.toBeNull();
  });

  it('accepts readonly options', () => {
    const options = [
      { heading: 'Group label', options: [{ label: 'Content0', value: 'content0' }] },
      { label: 'Content1', value: 'content1' },
    ] as const;
    const { queryByText, getByPlaceholderText } = renderAutocomplete({ options });
    fireEvent.click(getByPlaceholderText('Search'));

    expect(queryByText('Content0')).not.toBeNull();
    expect(queryByText('Content1')).not.toBeNull();
  });

  it('should skip disabled options when navigating with the keyboard', () => {
    const onSelect = vi.fn();
    const { getByPlaceholderText } = renderAutocomplete({
      options: [
        {
          heading: 'Group label',
          options: [
            { value: 'group-enabled', label: 'Group enabled' },
            { value: 'group-disabled', label: 'Group disabled', disabled: true },
            { value: 'group-after', label: 'Group after' },
          ],
        },
        { value: 'flat-disabled', label: 'Flat disabled', disabled: true },
        { value: 'flat-enabled', label: 'Flat enabled' },
      ],
      onSelect,
    });
    const input = getByPlaceholderText('Search');

    fireEvent.click(input);
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onSelect).toHaveBeenCalledWith('flat-enabled');
  });

  it('should highlight the first enabled option when opening', () => {
    const onSelect = vi.fn();
    const { getByPlaceholderText } = renderAutocomplete({
      options: [
        { value: 'disabled', label: 'Disabled', disabled: true },
        { value: 'enabled', label: 'Enabled' },
      ],
      onSelect,
    });
    const input = getByPlaceholderText('Search');

    fireEvent.click(input);
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onSelect).toHaveBeenCalledWith('enabled');
  });

  it('should close select on selecting item', () => {
    const { queryByText, getByPlaceholderText } = renderAutocomplete({});
    const trigger = getByPlaceholderText('Search');
    expect(trigger).not.toBeNull();
    trigger && fireEvent.click(trigger);

    const item = queryByText('Content0');
    expect(item).not.toBeNull();
    item && fireEvent.click(item);
    expect(item).not.toBeNull();
    expect(queryByText('Content1 long text content')).toBeNull();
  });

  it('should not close select on selecting diabled item', () => {
    const { queryByText, getByPlaceholderText } = renderAutocomplete({});
    const trigger = getByPlaceholderText('Search');
    expect(trigger).not.toBeNull();
    trigger && fireEvent.click(trigger);

    const item = queryByText('Content2');
    expect(item).not.toBeNull();
    item && fireEvent.click(item);
    expect(item).not.toBeNull();
    expect(queryByText('Content1 long text content')).not.toBeNull();
  });

  describe('combobox accessibility', () => {
    it('exposes the input as a combobox with a labelled listbox and options', () => {
      const { getByRole } = renderAutocomplete({ value: 'content0' });
      const input = getByRole('combobox', { name: 'Test Select Label' });

      expect(input).toHaveAttribute('aria-haspopup', 'listbox');
      expect(input).toHaveAttribute('aria-autocomplete', 'list');
      expect(input).toHaveAttribute('aria-expanded', 'false');
      expect(input).not.toHaveAttribute('aria-activedescendant');

      fireEvent.click(input);

      expect(input).toHaveAttribute('aria-expanded', 'true');
      const listbox = getByRole('listbox', { name: 'Test Select Label' });
      expect(input).toHaveAttribute('aria-controls', listbox.id);

      const selectedOption = getByRole('option', { name: 'Content0' });
      expect(selectedOption).toHaveAttribute('aria-selected', 'true');
      expect(input).toHaveAttribute('aria-activedescendant', selectedOption.id);

      const disabledOption = getByRole('option', { name: 'Content2' });
      expect(disabledOption).toHaveAttribute('aria-disabled', 'true');
      expect(disabledOption).toHaveAttribute('aria-selected', 'false');
    });

    it('opens the listbox when the user types and filters options', () => {
      const { getByRole, queryByRole, queryByText } = renderAutocomplete({});
      const input = getByRole('combobox');

      fireEvent.change(input, { target: { value: 'content3' } });

      expect(input).toHaveAttribute('aria-expanded', 'true');
      expect(getByRole('listbox')).toBeVisible();
      expect(getByRole('option', { name: 'Content3' })).toBeVisible();
      expect(queryByRole('option', { name: 'Content0' })).toBeNull();
      expect(queryByText('Content1 long text content')).toBeNull();
    });

    it('opens on ArrowDown, moves the highlight and selects on Enter', () => {
      const onSelect = vi.fn();
      const { getByRole, queryByRole } = renderAutocomplete({
        options: [
          { value: 'disabled', label: 'Disabled', disabled: true },
          { value: 'first', label: 'First' },
          { value: 'second', label: 'Second' },
        ],
        onSelect,
      });
      const input = getByRole('combobox');

      fireEvent.keyDown(input, { key: 'ArrowDown' });

      expect(input).toHaveAttribute('aria-expanded', 'true');
      expect(queryByRole('listbox')).toBeVisible();
      const first = getByRole('option', { name: 'First' });
      const second = getByRole('option', { name: 'Second' });
      expect(input).toHaveAttribute('aria-activedescendant', first.id);

      fireEvent.keyDown(input, { key: 'ArrowDown' });
      expect(input).toHaveAttribute('aria-activedescendant', second.id);

      fireEvent.keyDown(input, { key: 'Enter' });
      expect(onSelect).toHaveBeenCalledWith('second');
      expect(input).toHaveAttribute('aria-expanded', 'false');
      expect(queryByRole('listbox')).toBeNull();
    });

    it('closes on Escape and keeps focus in the combobox', () => {
      const { getByRole, queryByRole } = renderAutocomplete({});
      const input = getByRole('combobox');
      input.focus();

      fireEvent.keyDown(input, { key: 'ArrowDown' });
      expect(queryByRole('listbox')).toBeVisible();

      fireEvent.keyDown(input, { key: 'Escape' });

      expect(input).toHaveAttribute('aria-expanded', 'false');
      expect(queryByRole('listbox')).toBeNull();
      expect(input).toHaveFocus();
    });
  });

  describe('onSearch enabled', () => {
    it('on open show all options', () => {
      const { queryByText, getByPlaceholderText } = renderAutocomplete({});
      const trigger = getByPlaceholderText('Search');
      expect(trigger).not.toBeNull();
      trigger && fireEvent.click(trigger);

      expect(queryByText('Content0')).not.toBeNull();
      expect(queryByText('Content1 long text content')).not.toBeNull();
      expect(queryByText('Content2')).not.toBeNull();
      expect(queryByText('Content3')).not.toBeNull();
      expect(queryByText('Content4')).not.toBeNull();
    });

    it('filter by text', () => {
      const { queryByText, getByRole, getByPlaceholderText } = renderAutocomplete({});
      const trigger = getByPlaceholderText('Search');
      expect(trigger).not.toBeNull();
      trigger && fireEvent.click(trigger);

      expect(queryByText('Group label')).toBeVisible();
      expect(queryByText('Content0')).not.toBeNull();
      expect(queryByText('Content1 long text content')).not.toBeNull();
      expect(queryByText('Content2')).not.toBeNull();
      expect(queryByText('Content3')).not.toBeNull();
      expect(queryByText('Content4')).not.toBeNull();
      fireEvent.change(getByRole('combobox'), {
        target: { value: 'content3' },
      });
      expect(queryByText('Content3')).not.toBeNull();
      expect(queryByText('Content1 long text content')).toBeNull();
      expect(queryByText('Group label')).not.toBeVisible();
    });

    it('filter by text in options', () => {
      const { queryByText, getByRole, getByPlaceholderText } = renderAutocomplete({
        options: selectOptions,
      });
      const trigger = getByPlaceholderText('Search');
      expect(trigger).not.toBeNull();
      trigger && fireEvent.click(trigger);

      expect(queryByText('Group label')).toBeVisible();
      expect(queryByText('Content0')).not.toBeNull();
      expect(queryByText('Content1 long text content')).not.toBeNull();
      expect(queryByText('Content2')).not.toBeNull();
      expect(queryByText('Content3')).not.toBeNull();
      expect(queryByText('Content4')).not.toBeNull();
      fireEvent.change(getByRole('combobox'), {
        target: { value: 'content3' },
      });
      expect(queryByText('Content3')).not.toBeNull();
      expect(queryByText('Content1 long text content')).toBeNull();
      expect(queryByText('Group label')).not.toBeVisible();
    });

    it('on clear show all data', () => {
      const { queryByText, getByTestId, getByPlaceholderText } = renderAutocomplete({});
      const trigger = getByPlaceholderText('Search');
      expect(trigger).not.toBeNull();
      trigger && fireEvent.click(trigger);

      fireEvent.change(trigger, {
        target: { value: 'content3' },
      });
      expect(queryByText('Content3')).not.toBeNull();
      expect(queryByText('Content1 long text content')).toBeNull();
      expect(queryByText('Group label')).not.toBeVisible();
      fireEvent.click(getByTestId('textfield-clear'));
      expect(queryByText('Group label')).toBeVisible();
      expect(queryByText('Content0')).not.toBeNull();
      expect(queryByText('Content1 long text content')).not.toBeNull();
      expect(queryByText('Content2')).not.toBeNull();
      expect(queryByText('Content3')).not.toBeNull();
      expect(queryByText('Content4')).not.toBeNull();
      expect(document.activeElement).toBe(trigger);
    });

    it('on no options available show no data', () => {
      const { queryByText, getByRole, getByPlaceholderText } = renderAutocomplete({});
      const trigger = getByPlaceholderText('Search');
      expect(trigger).not.toBeNull();
      trigger && fireEvent.click(trigger);

      fireEvent.change(getByRole('combobox'), {
        target: { value: 'nodata' },
      });
      expect(queryByText('Content2')).toBeNull();
      expect(queryByText('Content1 long text content')).toBeNull();
      expect(queryByText('Group label')).not.toBeVisible();
      const btn = queryByText(/No Options found/i);
      expect(btn).not.toBeNull();
      btn && fireEvent.click(btn);
      expect(btn).not.toBeNull();
    });
  });
});
