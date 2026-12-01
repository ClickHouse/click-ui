import { fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SplitButton } from '@/components/SplitButton';
import type { Menu, SplitButtonProps } from '@/components/SplitButton';
import { renderCUI } from '@/utils/test-utils';

interface Props extends Pick<
  SplitButtonProps,
  'dir' | 'open' | 'defaultOpen' | 'onOpenChange' | 'modal'
> {
  disabled?: boolean;
  menuLabel?: string;
  htmlType?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
}

const menuItems: Menu[] = [
  {
    type: 'group',
    items: [
      {
        label: 'Content0',
      },
    ],
  },
  {
    icon: 'code',
    iconDir: 'start',
    label: 'Content1',
  },
  {
    type: 'sub-menu',
    icon: 'code',
    label: 'Hover over',
    items: [
      {
        type: 'group',
        items: [
          {
            label: 'SubContent0',
          },
        ],
      },
      {
        label: 'SubContent1',
      },
    ],
  },
  {
    icon: 'code',
    iconDir: 'end',
    label: 'Content2',
  },
  {
    label: 'Content3',
  },
];

describe('SplitButton', () => {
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
  const mainButtonClick = vi.fn();
  beforeEach(() => {
    mainButtonClick.mockReset();
  });
  const renderDropdown = ({ disabled, ...props }: Props) =>
    renderCUI(
      <SplitButton
        menu={menuItems}
        disabled={disabled}
        onClick={mainButtonClick}
        {...props}
      >
        <div>SplitButton Main Trigger</div>
      </SplitButton>
    );

  it('should not open dropdown on pointer on main btn', async () => {
    const { queryByText } = renderDropdown({});
    const dropdownTrigger = queryByText('SplitButton Main Trigger');
    expect(dropdownTrigger).not.toBeNull();
    dropdownTrigger && (await userEvent.click(dropdownTrigger));
    expect(queryByText('Content0')).toBeNull();
    expect(mainButtonClick).toHaveBeenCalledTimes(1);
  });

  it('should not trigger onClick on pointer on disabled btn', async () => {
    const { queryByText } = renderDropdown({
      disabled: true,
    });
    const dropdownTrigger = queryByText('SplitButton Main Trigger');
    expect(dropdownTrigger).not.toBeNull();
    dropdownTrigger && (await userEvent.click(dropdownTrigger));
    expect(mainButtonClick).toHaveBeenCalledTimes(0);
  });

  it('should open dropdown on pointer on secondary btn', async () => {
    const { getByTestId, getByText } = renderDropdown({});
    const dropdownTrigger = getByTestId('split-button-dropdown');
    expect(dropdownTrigger).not.toBeNull();
    await userEvent.click(dropdownTrigger);
    expect(getByText('Content0')).not.toBeNull();
  });

  it('accepts a readonly menu', async () => {
    const menu = [
      { type: 'group', items: [{ label: 'Grouped' }] },
      { type: 'sub-menu', label: 'Nested', items: [{ label: 'SubItem' }] },
      { label: 'Plain' },
    ] as const;
    const { getByTestId, getByText } = renderCUI(
      <SplitButton menu={menu}>Main</SplitButton>
    );
    await userEvent.click(getByTestId('split-button-dropdown'));

    expect(getByText('Grouped')).toBeInTheDocument();
    expect(getByText('Nested')).toBeInTheDocument();
    expect(getByText('Plain')).toBeInTheDocument();
  });

  it('should not open disabled dropdown on pointer', async () => {
    const { getByTestId, queryByText } = renderDropdown({
      disabled: true,
    });
    const dropdownTrigger = getByTestId('split-button-dropdown');
    expect(dropdownTrigger).not.toBeNull();
    await userEvent.click(dropdownTrigger);
    expect(queryByText('Content0')).toBeNull();
  });

  it('should close dropdown on pointering outside content', async () => {
    const { getByTestId, queryByText } = renderDropdown({});
    const dropdownTrigger = getByTestId('split-button-dropdown');
    expect(dropdownTrigger).not.toBeNull();
    await userEvent.click(dropdownTrigger);
    expect(queryByText('Content0')).not.toBeNull();
    await userEvent.click(document.body);
    expect(queryByText('Content0')).toBeNull();
  });

  it('should close dropdown on selecting item', async () => {
    const { getByTestId, getByText, queryByText } = renderDropdown({});
    const dropdownTrigger = getByTestId('split-button-dropdown');
    expect(dropdownTrigger).not.toBeNull();
    await userEvent.click(dropdownTrigger);
    expect(getByText('Content0')).not.toBeNull();
    const item = queryByText('Content0');
    expect(item).not.toBeNull();
    item && fireEvent.click(item);
    expect(item).not.toBeNull();
    expect(queryByText('Content1')).toBeNull();
  });

  it('should open submenu dropdown on selecting item with subcontent', async () => {
    const { getByTestId, getByText, queryByText } = renderDropdown({});
    const dropdownTrigger = getByTestId('split-button-dropdown');
    expect(dropdownTrigger).not.toBeNull();
    await userEvent.click(dropdownTrigger);

    expect(queryByText('Content0')).not.toBeNull();
    const item = getByText('Hover over');
    expect(item).not.toBeNull();
    await userEvent.hover(item);
    await waitFor(() => {
      expect(queryByText('SubContent0')).not.toBeNull();
    });
    expect(item).not.toBeNull();
  });

  it('should close dropdown on selecting sub item', async () => {
    const { getByTestId, queryByText } = renderDropdown({});
    const dropdownTrigger = getByTestId('split-button-dropdown');
    expect(dropdownTrigger).not.toBeNull();
    await userEvent.click(dropdownTrigger);

    expect(queryByText('Content0')).not.toBeNull();
    const item = queryByText('Hover over');
    item && (await userEvent.hover(item));
    await waitFor(() => {
      expect(queryByText('SubContent0')).not.toBeNull();
    });
    expect(item).not.toBeNull();
    const subItem = queryByText('SubContent0');
    subItem && fireEvent.click(subItem);
    await waitFor(() => {
      expect(queryByText('SubContent1')).toBeNull();
    });
    expect(queryByText('Content0')).toBeNull();
  });

  it('should not close dropdown on selecting disabled item', async () => {
    const { getByTestId, queryByText } = renderDropdown({});
    const dropdownTrigger = getByTestId('split-button-dropdown');
    expect(dropdownTrigger).not.toBeNull();
    await userEvent.click(dropdownTrigger);

    expect(queryByText('Content3')).not.toBeNull();
    const item = queryByText('Content3');
    expect(item).not.toBeNull();
    item && fireEvent.pointerDown(item);
    expect(item).not.toBeNull();
    expect(queryByText('Content2')).not.toBeNull();
  });

  describe('menu button', () => {
    it('is a button named "More options" that controls a menu', () => {
      const { getByRole } = renderDropdown({});
      const menuButton = getByRole('button', { name: 'More options' });
      expect(menuButton).toHaveAttribute('type', 'button');
      expect(menuButton).toHaveAttribute('aria-haspopup', 'menu');
      expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    });

    it('uses menuLabel as its accessible name', () => {
      const { getByRole } = renderDropdown({ menuLabel: 'Export formats' });
      expect(getByRole('button', { name: 'Export formats' })).toBeInTheDocument();
    });

    it.each(['{Enter}', ' ', '{ArrowDown}'])(
      'is reached with Tab after the main button and opens the menu with %s',
      async key => {
        const { getByRole, getAllByRole, getByText, queryByRole } = renderDropdown({});
        await userEvent.tab();
        expect(getByText('SplitButton Main Trigger').closest('button')).toHaveFocus();
        await userEvent.tab();
        const menuButton = getByRole('button', { name: 'More options' });
        expect(menuButton).toHaveFocus();
        await userEvent.keyboard(key);
        expect(getByText('Content0')).toBeInTheDocument();
        expect(menuButton).toHaveAttribute('aria-expanded', 'true');
        expect(mainButtonClick).not.toHaveBeenCalled();
        // Focus moves into the menu, and Escape gives it back to the menu button rather than to <body>.
        await waitFor(() => expect(getAllByRole('menuitem')[0]).toHaveFocus());
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(queryByRole('menu')).not.toBeInTheDocument());
        expect(menuButton).toHaveFocus();
      }
    );

    it('is disabled and skipped by Tab when the split button is disabled', async () => {
      const { getByRole } = renderDropdown({ disabled: true });
      const menuButton = getByRole('button', { name: 'More options' });
      expect(menuButton).toBeDisabled();
      expect(menuButton).toHaveAttribute('aria-disabled', 'true');
      await userEvent.tab();
      expect(menuButton).not.toHaveFocus();
    });
  });

  describe('native button type', () => {
    it.each(['submit', 'button', 'reset'] as const)(
      'uses htmlType to set type=%s on the primary button',
      htmlType => {
        const { getByText } = renderDropdown({ htmlType });
        const button = getByText('SplitButton Main Trigger').closest('button');
        expect(button).toHaveAttribute('type', htmlType);
      }
    );

    it('does not submit an enclosing form when htmlType="button"', () => {
      const handleSubmit = vi.fn(e => e.preventDefault());
      const { getByText } = renderCUI(
        <form onSubmit={handleSubmit}>
          <SplitButton
            menu={menuItems}
            htmlType="button"
          >
            <div>SplitButton Main Trigger</div>
          </SplitButton>
        </form>
      );

      fireEvent.click(getByText('SplitButton Main Trigger'));

      expect(handleSubmit).not.toHaveBeenCalled();
    });
  });

  describe('menu item onClick', () => {
    const renderWithItem = (onClick: () => void) =>
      renderCUI(
        <SplitButton menu={[{ label: 'Export', onClick }, { label: 'Share' }]}>
          Save
        </SplitButton>
      );

    it.each([
      ['Enter', '{Enter}'],
      ['Space', ' '],
    ])('runs once when %s activates the item', async (_, key) => {
      const onClick = vi.fn();
      const { getByRole } = renderWithItem(onClick);

      getByRole('button', { name: 'More options' }).focus();
      await userEvent.keyboard('{Enter}');
      await waitFor(() =>
        expect(getByRole('menuitem', { name: 'Export' })).toHaveFocus()
      );
      await userEvent.keyboard(key);

      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('runs once on a pointer click', async () => {
      const onClick = vi.fn();
      const { getByRole } = renderWithItem(onClick);

      await userEvent.click(getByRole('button', { name: 'More options' }));
      await userEvent.click(getByRole('menuitem', { name: 'Export' }));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
