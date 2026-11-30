import { act, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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
      fireEvent.change(getByRole('textbox'), {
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
      fireEvent.change(getByRole('textbox'), {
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

      fireEvent.change(getByRole('textbox'), {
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

  describe('keyboard', () => {
    it('opens the list with ArrowDown from the focused field, without a pointer', async () => {
      const { queryByText, getByRole } = renderAutocomplete({});

      await userEvent.tab();
      expect(getByRole('textbox', { name: 'Test Select Label' })).toHaveFocus();
      expect(queryByText('Content0')).toBeNull();

      await userEvent.keyboard('{ArrowDown}');

      expect(queryByText('Content0')).not.toBeNull();
      expect(getByRole('textbox', { name: 'Test Select Label' })).toHaveFocus();
    });

    it('opens on the first enabled option, so Enter selects it', async () => {
      const onSelect = vi.fn();
      renderAutocomplete({ onSelect });

      await userEvent.tab();
      await userEvent.keyboard('{ArrowDown}');
      await userEvent.keyboard('{Enter}');

      expect(onSelect).toHaveBeenCalledWith('content0');
    });

    it('opens the list when the user types into the closed field', async () => {
      const { queryByText } = renderAutocomplete({});

      await userEvent.tab();
      await userEvent.keyboard('Content3');

      expect(queryByText('Content3')).not.toBeNull();
      expect(queryByText('Content0')).toBeNull();
    });

    it('does not open a disabled field from the keyboard', () => {
      const { queryByText, getByPlaceholderText } = renderAutocomplete({
        disabled: true,
      });

      fireEvent.keyDown(getByPlaceholderText('Search'), { key: 'ArrowDown' });

      expect(queryByText('Content0')).toBeNull();
    });
  });

  it('does not pass allowCreateOption to the DOM', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- the test covers the deprecated prop on purpose
    const { getByPlaceholderText } = renderAutocomplete({ allowCreateOption: true });

    const input = getByPlaceholderText('Search');
    expect(input).not.toHaveAttribute('allowcreateoption');
    expect(input).not.toHaveAttribute('allowCreateOption');
    expect(
      error.mock.calls.some(call =>
        call.some(arg => String(arg).includes('allowCreateOption'))
      )
    ).toBe(false);
    error.mockRestore();
  });
});
