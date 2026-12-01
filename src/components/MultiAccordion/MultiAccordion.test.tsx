import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MultiAccordion, MultiAccordionProps } from '@/components/MultiAccordion';
import { renderCUI } from '@/utils/test-utils';
const children = (
  <>
    <MultiAccordion.Item
      value="content0"
      icon="user"
      title="Option 1"
      isCompleted
    >
      Content0
    </MultiAccordion.Item>
    <MultiAccordion.Item
      value="content1"
      title="Option 2"
    >
      Content1 long text content
    </MultiAccordion.Item>
  </>
);
const multiAccordionCss = readFileSync(
  join(__dirname, 'MultiAccordion.module.css'),
  'utf8'
);

describe('MultiAccordion', () => {
  const renderAccordion = (props: MultiAccordionProps) =>
    renderCUI(<MultiAccordion {...props} />);

  it('should render the multi accordion type single', () => {
    const { getByText, queryByText } = renderAccordion({
      type: 'single',
      children,
    } as MultiAccordionProps);
    const trigger1 = getByText('Option 1');
    const trigger2 = getByText('Option 2');
    expect(trigger1).toBeTruthy();
    fireEvent.click(trigger1);
    expect(getByText('Content0')).toBeTruthy();
    expect(queryByText('Content1 long text content')).toBeNull();
    fireEvent.click(trigger2);
    expect(getByText('Content1 long text content')).toBeTruthy();
    expect(queryByText('Content0')).toBeNull();
    fireEvent.click(trigger2);
    expect(getByText('Content1 long text content')).toBeTruthy();
  });

  it('should render the multi accordion type single collapsible', () => {
    const { getByText, queryAllByTestId, queryByText } = renderAccordion({
      type: 'single',
      collapsible: true,
      children,
    } as MultiAccordionProps);
    const trigger1 = getByText('Option 1');
    const trigger2 = getByText('Option 2');
    expect(trigger1).toBeTruthy();
    fireEvent.click(trigger1);
    expect(getByText('Content0')).toBeTruthy();
    expect(queryByText('Content1 long text content')).toBeNull();
    fireEvent.click(trigger2);
    expect(getByText('Content1 long text content')).toBeTruthy();
    expect(queryByText('Content0')).toBeNull();
    fireEvent.click(trigger2);
    expect(queryByText('Content1 long text content')).toBeNull();
    expect(queryAllByTestId('accordion-status-icon')).toHaveLength(0);
  });

  it('should render the multi accordion type multiple', () => {
    const { getByText, queryByText } = renderAccordion({
      type: 'multiple',
      children,
    } as MultiAccordionProps);
    const trigger1 = getByText('Option 1');
    const trigger2 = getByText('Option 2');
    expect(trigger1).toBeTruthy();
    fireEvent.click(trigger1);
    expect(getByText('Content0')).toBeTruthy();
    expect(queryByText('Content1 long text content')).toBeNull();
    fireEvent.click(trigger2);
    expect(getByText('Content1 long text content')).toBeTruthy();
    expect(getByText('Content0')).toBeTruthy();
    fireEvent.click(trigger2);
    expect(queryByText('Content1 long text content')).toBeNull();
  });

  it('should show check', () => {
    const { getAllByTestId, getByText } = renderAccordion({
      type: 'single',
      showCheck: true,
      children,
    } as MultiAccordionProps);
    expect(getByText('Option 1')).toBeTruthy();
    expect(getByText('Option 2')).toBeTruthy();
    expect(getAllByTestId('accordion-status-icon')).toHaveLength(2);
  });

  it('should trigger markAsCompleted onClicking check', () => {
    const markAsCompleted = vi.fn();
    const { getAllByTestId, getByText } = renderAccordion({
      type: 'single',
      showCheck: true,
      markAsCompleted,
      children,
    } as MultiAccordionProps);
    expect(getByText('Option 1')).toBeTruthy();
    expect(getByText('Option 2')).toBeTruthy();
    const statusIcons = getAllByTestId('accordion-status-icon');
    expect(statusIcons).toHaveLength(2);
    fireEvent.click(statusIcons[0]);
    expect(markAsCompleted).toHaveBeenCalledOnce();
  });

  it('should not toggle the item when the check is clicked', () => {
    const { getAllByTestId, queryByText } = renderAccordion({
      type: 'single',
      showCheck: true,
      markAsCompleted: vi.fn(),
      children,
    } as MultiAccordionProps);
    fireEvent.click(getAllByTestId('accordion-status-icon')[0]);
    expect(queryByText('Content0')).toBeNull();
  });

  it('should report a string for type single and an array for type multiple', () => {
    const onSingleChange = vi.fn();
    const single = renderAccordion({
      type: 'single',
      collapsible: true,
      onValueChange: onSingleChange,
      children,
    } as MultiAccordionProps);
    fireEvent.click(single.getByText('Option 1'));
    fireEvent.click(single.getByText('Option 1'));
    expect(onSingleChange.mock.calls.map(call => call[0])).toEqual(['content0', '']);
    single.unmount();

    const onMultipleChange = vi.fn();
    const multiple = renderAccordion({
      type: 'multiple',
      defaultValue: ['content0'],
      onValueChange: onMultipleChange,
      children,
    } as MultiAccordionProps);
    fireEvent.click(multiple.getByText('Option 2'));
    expect(onMultipleChange.mock.calls[0][0]).toEqual(['content0', 'content1']);
  });

  it('should expose aria-expanded and aria-controls on the trigger', async () => {
    const { getByRole } = renderAccordion({
      type: 'single',
      defaultValue: 'content0',
      children,
    } as MultiAccordionProps);
    const trigger = getByRole('button', { name: /Option 1/ });
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    // UI SDK links the trigger to its panel once the panel has mounted.
    await waitFor(() => {
      expect(trigger).toHaveAttribute('aria-controls', getByRole('region').id);
    });
    expect(getByRole('button', { name: /Option 2/ })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  describe('icons', () => {
    it('hides the chevron from assistive technology', () => {
      const { getByRole, queryByLabelText } = renderAccordion({
        type: 'single',
        children,
      } as MultiAccordionProps);
      const trigger = getByRole('button', { name: 'Option 2' });
      expect(trigger.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
      expect(queryByLabelText('accordion icon')).not.toBeInTheDocument();
    });

    it('names the check by its state when it is not interactive', () => {
      const { getByRole } = renderAccordion({
        type: 'single',
        showCheck: true,
        children,
      } as MultiAccordionProps);
      expect(getByRole('button', { name: 'Option 1 Completed' })).toBeInTheDocument();
      expect(getByRole('button', { name: 'Option 2 Not completed' })).toBeInTheDocument();
    });

    it('makes the check a button named by its state, next to the trigger', () => {
      const { getAllByRole, getByRole } = renderAccordion({
        type: 'single',
        showCheck: true,
        markAsCompleted: vi.fn(),
        children,
      } as MultiAccordionProps);
      const completed = getByRole('button', { name: 'Completed' });
      const pending = getByRole('button', { name: 'Mark as completed' });
      expect(completed).toHaveAccessibleDescription('Option 1');
      expect(pending).toHaveAccessibleDescription('Option 2');
      // The triggers keep their own names and hold no other control.
      const trigger = getByRole('button', { name: 'Option 1' });
      expect(trigger).not.toContainElement(completed);
      expect(getAllByRole('button')).toHaveLength(4);
    });

    it('runs markAsCompleted from the keyboard without toggling the item', async () => {
      const user = userEvent.setup();
      const markAsCompleted = vi.fn();
      const { getByRole, queryByText } = renderAccordion({
        type: 'single',
        showCheck: true,
        markAsCompleted,
        children,
      } as MultiAccordionProps);
      await user.tab();
      expect(getByRole('button', { name: 'Option 1' })).toHaveFocus();
      await user.tab();
      expect(getByRole('button', { name: 'Completed' })).toHaveFocus();
      await user.keyboard('{Enter}');
      await user.keyboard(' ');
      expect(markAsCompleted).toHaveBeenCalledTimes(2);
      expect(markAsCompleted).toHaveBeenCalledWith('content0');
      expect(queryByText('Content0')).toBeNull();
    });
  });

  describe('keyboard', () => {
    const threeItems = (
      <>
        <MultiAccordion.Item
          value="one"
          title="One"
        >
          <input aria-label="Name" />
        </MultiAccordion.Item>
        <MultiAccordion.Item
          value="two"
          title="Two"
          disabled
        >
          Content two
        </MultiAccordion.Item>
        <MultiAccordion.Item
          value="three"
          title="Three"
        >
          Content three
        </MultiAccordion.Item>
      </>
    );

    it('moves between enabled headers with the arrow keys, Home and End, and wraps', async () => {
      const user = userEvent.setup();
      const { getByRole } = renderAccordion({
        type: 'multiple',
        children: threeItems,
      } as MultiAccordionProps);
      const one = getByRole('button', { name: 'One' });
      const three = getByRole('button', { name: 'Three' });
      await user.tab();
      expect(one).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(three).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(one).toHaveFocus();
      await user.keyboard('{ArrowUp}');
      expect(three).toHaveFocus();
      await user.keyboard('{Home}');
      expect(one).toHaveFocus();
      await user.keyboard('{End}');
      expect(three).toHaveFocus();
      // Vertical by default: the horizontal arrows do nothing.
      await user.keyboard('{ArrowLeft}{ArrowRight}');
      expect(three).toHaveFocus();
    });

    it('uses the horizontal arrow keys with orientation horizontal, mirrored in rtl', async () => {
      const user = userEvent.setup();
      const { getByRole, rerender } = renderAccordion({
        type: 'multiple',
        orientation: 'horizontal',
        children: threeItems,
      } as MultiAccordionProps);
      const one = getByRole('button', { name: 'One' });
      const three = getByRole('button', { name: 'Three' });
      await user.tab();
      await user.keyboard('{ArrowDown}');
      expect(one).toHaveFocus();
      await user.keyboard('{ArrowRight}');
      expect(three).toHaveFocus();
      await user.keyboard('{ArrowLeft}');
      expect(one).toHaveFocus();

      rerender(
        <MultiAccordion
          type="multiple"
          orientation="horizontal"
          dir="rtl"
        >
          {threeItems}
        </MultiAccordion>
      );
      act(() => getByRole('button', { name: 'One' }).focus());
      await user.keyboard('{ArrowLeft}');
      expect(getByRole('button', { name: 'Three' })).toHaveFocus();
    });

    it('leaves the arrow keys alone inside an open panel', async () => {
      const user = userEvent.setup();
      const { getByRole } = renderAccordion({
        type: 'multiple',
        defaultValue: ['one'],
        children: threeItems,
      } as MultiAccordionProps);
      const input = getByRole('textbox', { name: 'Name' });
      await user.click(input);
      await user.keyboard('{ArrowDown}{End}');
      expect(input).toHaveFocus();
    });

    it('calls a consumer onKeyDown, which can prevent the move', async () => {
      const user = userEvent.setup();
      const { getByRole } = renderAccordion({
        type: 'multiple',
        onKeyDown: event => event.preventDefault(),
        children: threeItems,
      } as MultiAccordionProps);
      await user.tab();
      await user.keyboard('{ArrowDown}');
      expect(getByRole('button', { name: 'One' })).toHaveFocus();
    });
  });

  describe('disabled item', () => {
    it('is marked disabled and does not open on click, Enter or Space', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const { getByRole, queryByText } = renderAccordion({
        type: 'multiple',
        onValueChange,
        children: (
          <MultiAccordion.Item
            value="two"
            title="Two"
            disabled
          >
            Content two
          </MultiAccordion.Item>
        ),
      } as MultiAccordionProps);
      const trigger = getByRole('button', { name: 'Two' });
      expect(trigger).toHaveAttribute('aria-disabled', 'true');
      expect(trigger).toHaveAttribute('data-disabled');
      expect(multiAccordionCss).toMatch(
        /\.multi-accordion__trigger\[data-disabled\][^{]*\{[^}]*cursor: not-allowed;/
      );

      await user.click(trigger);
      act(() => trigger.focus());
      await user.keyboard('{Enter}');
      await user.keyboard(' ');

      expect(onValueChange).not.toHaveBeenCalled();
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(queryByText('Content two')).toBeNull();
    });
  });

  it('turns the chevron transition off for reduced motion', () => {
    expect(multiAccordionCss).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.multi-accordion__icon-wrapper \{\s*transition: none;/
    );
  });
});
