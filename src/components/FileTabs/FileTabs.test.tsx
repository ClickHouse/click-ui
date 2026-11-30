import { fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { FileTabs, FileTabStatusType } from '@/components/FileTabs';
import { renderCUI } from '@/utils/test-utils';

const tabs = ['tab1', 'tab2', 'tab3'];
describe('FileTabs', () => {
  const onReorderTab = vi.fn();
  const onClose = vi.fn();
  const onSelect = vi.fn();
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
  beforeEach(() => {
    onReorderTab.mockClear();
    onClose.mockClear();
    onSelect.mockClear();
  });

  const renderTabs = ({
    selectedIndex,
    status,
  }: {
    selectedIndex?: number;
    status?: FileTabStatusType;
  }) =>
    renderCUI(
      <FileTabs
        onReorderTab={onReorderTab}
        onClose={onClose}
        onSelect={onSelect}
        selectedIndex={selectedIndex}
        data-testid="tab-container"
      >
        {tabs.map((option, index) => (
          <FileTabs.Tab
            index={index}
            key={`${option}-${index}`}
            icon="code-in-square"
            status={index === 0 ? status : undefined}
            text={`Tab ${index} value-${option}`}
            testId="tab-element"
          />
        ))}
      </FileTabs>
    );

  it('should show all tabs', () => {
    const { getAllByRole } = renderTabs({});
    const tabElements = getAllByRole('tab');
    expect(tabElements).toHaveLength(3);
  });

  it('renders close buttons with type="button" so they do not submit a form', () => {
    const { getByTestId } = renderTabs({});
    expect(getByTestId('tab-element-0-close')).toHaveAttribute('type', 'button');
  });

  it('should call onSelect on clicking tab', () => {
    const { getByTestId } = renderTabs({});
    const tabElement = getByTestId('tab-element-0');
    fireEvent.click(tabElement);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  // The hover-driven show/hide of the close button and status indicator is
  // expressed entirely in CSS (`[data-type='close']` / `[data-indicator]`
  // toggled under `:hover`). JSDOM does not evaluate those stylesheet rules,
  // so the visual behavior is asserted in the Playwright visual-regression
  // spec (tests/display/filetabs.spec.ts) instead. The unit tests here cover
  // only the data-attribute contract that JS controls.
  describe('On hover interactions', () => {
    describe('Close button', () => {
      it('renders with the close data attribute', () => {
        const { getByTestId } = renderTabs({});
        const closeButton = getByTestId('tab-element-0-close');

        expect(closeButton).toHaveAttribute('data-type', 'close');
      });
    });

    describe('Status indicator', () => {
      it('reflects the status via the data-indicator attribute', () => {
        const { getByTestId } = renderTabs({ status: 'warning' });
        const indicator = getByTestId('tab-element-0-status');

        expect(indicator).toHaveAttribute('data-indicator', 'warning');
      });
    });
  });

  describe('accessibility', () => {
    it('names each tab by its text and marks the selected one', () => {
      const { getByRole, getAllByRole } = renderTabs({ selectedIndex: 1 });

      expect(getByRole('tab', { name: 'Tab 1 value-tab2' })).toHaveAttribute(
        'aria-selected',
        'true'
      );
      expect(getByRole('tab', { name: 'Tab 0 value-tab1' })).toHaveAttribute(
        'aria-selected',
        'false'
      );
      expect(getAllByRole('tab', { selected: true })).toHaveLength(1);
    });

    it('is a single Tab stop on the selected tab, with no positive tabindex', () => {
      const { getAllByRole } = renderTabs({ selectedIndex: 1 });

      expect(getAllByRole('tab').map(tab => tab.getAttribute('tabindex'))).toEqual([
        '-1',
        '0',
        '-1',
      ]);
    });

    it('puts the Tab stop on the first tab when nothing is selected', () => {
      const { getAllByRole } = renderTabs({});

      expect(getAllByRole('tab').map(tab => tab.getAttribute('tabindex'))).toEqual([
        '0',
        '-1',
        '-1',
      ]);
    });

    it('moves focus between tabs with the arrow keys, Home and End', async () => {
      const { getAllByRole } = renderTabs({ selectedIndex: 0 });
      const [first, second, third] = getAllByRole('tab');

      first.focus();
      await userEvent.keyboard('{ArrowRight}');
      expect(second).toHaveFocus();
      await userEvent.keyboard('{End}');
      expect(third).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}');
      expect(first).toHaveFocus();
      await userEvent.keyboard('{ArrowLeft}');
      expect(third).toHaveFocus();
      await userEvent.keyboard('{Home}');
      expect(first).toHaveFocus();
      expect(onSelect).not.toHaveBeenCalled();
    });

    it('selects the focused tab with Enter and with Space', async () => {
      const { getAllByRole } = renderTabs({ selectedIndex: 0 });

      getAllByRole('tab')[1].focus();
      await userEvent.keyboard('{Enter}');
      expect(onSelect).toHaveBeenLastCalledWith(1);

      getAllByRole('tab')[2].focus();
      await userEvent.keyboard(' ');
      expect(onSelect).toHaveBeenLastCalledWith(2);
    });

    it('closes the focused tab with Delete', async () => {
      const { getAllByRole } = renderTabs({ selectedIndex: 0 });

      getAllByRole('tab')[1].focus();
      await userEvent.keyboard('{Delete}');

      expect(onClose).toHaveBeenCalledWith(1);
    });

    it('names each close button after its tab and keeps its icon decorative', () => {
      const { getByRole, queryByRole } = renderTabs({});

      const close = getByRole('button', { name: 'Close Tab 0 value-tab1' });
      expect(close.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
      expect(queryByRole('button', { name: 'cross' })).not.toBeInTheDocument();
      expect(queryByRole('img')).not.toBeInTheDocument();
    });

    it('closes without selecting when Enter is pressed on the close button', async () => {
      const { getByRole } = renderTabs({});

      getByRole('button', { name: 'Close Tab 2 value-tab3' }).focus();
      await userEvent.keyboard('{Enter}');

      expect(onClose).toHaveBeenCalledWith(2);
      expect(onSelect).not.toHaveBeenCalled();
    });
  });
});
