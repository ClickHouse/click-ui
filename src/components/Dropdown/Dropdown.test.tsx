import { fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Dropdown } from '@/components/Dropdown';
import type { DropdownProps } from '@/components/Dropdown';
import { renderCUI } from '@/utils/test-utils';

interface Props extends DropdownProps {
  disabled?: boolean;
}

describe('Dropdown', () => {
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
  const renderDropdown = ({ disabled, ...props }: Props) =>
    renderCUI(
      <Dropdown {...props}>
        <Dropdown.Trigger disabled={disabled}>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Group>
            <Dropdown.Item>Content0</Dropdown.Item>
          </Dropdown.Group>
          <Dropdown.Item>Content1 long text content</Dropdown.Item>
          <Dropdown.Sub>
            <Dropdown.Trigger sub>Hover over</Dropdown.Trigger>
            <Dropdown.Content sub>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown.Sub>
          <Dropdown.Item>Content2</Dropdown.Item>
          <Dropdown.Item disabled>Content3</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

  it('should open dropdown on pointer', async () => {
    const { getByText } = renderDropdown({});
    const dropdownTrigger = getByText('Dropdown Trigger');
    expect(dropdownTrigger).not.toBeNull();
    await userEvent.click(dropdownTrigger);
    expect(getByText('Content0')).not.toBeNull();
  });

  it('should not open disabled dropdown on pointer', async () => {
    const { getByText, queryByText } = renderDropdown({
      disabled: true,
    });
    const dropdownTrigger = getByText('Dropdown Trigger');
    expect(dropdownTrigger).not.toBeNull();
    await userEvent.click(dropdownTrigger);
    expect(queryByText('Content0')).toBeNull();
  });

  it('should close dropdown on pointering outside content', async () => {
    const { getByText, queryByText } = renderDropdown({});
    const dropdownTrigger = getByText('Dropdown Trigger');
    expect(dropdownTrigger).not.toBeNull();
    await userEvent.click(dropdownTrigger);
    expect(queryByText('Content0')).not.toBeNull();
    await userEvent.click(document.body);
    expect(queryByText('Content0')).toBeNull();
  });

  it('should close dropdown on selecting item', async () => {
    const { getByText, queryByText } = renderDropdown({});
    const dropdownTrigger = getByText('Dropdown Trigger');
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
    const { getByText, queryByText } = renderDropdown({});
    const dropdownTrigger = getByText('Dropdown Trigger');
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
    const { getByText, queryByText } = renderDropdown({});
    const dropdownTrigger = getByText('Dropdown Trigger');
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
    const { getByText, queryByText } = renderDropdown({});
    await userEvent.click(getByText('Dropdown Trigger'));

    await userEvent.click(getByText('Content3'));

    expect(queryByText('Content2')).not.toBeNull();
  });

  it('should render item with danger type', async () => {
    const { getByText, queryByText } = renderCUI(
      <Dropdown>
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item type="default">Default Item</Dropdown.Item>
          <Dropdown.Item type="danger">Danger Item</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

    const dropdownTrigger = getByText('Dropdown Trigger');
    await userEvent.click(dropdownTrigger);

    const defaultItem = queryByText('Default Item');
    const dangerItem = queryByText('Danger Item');

    expect(defaultItem).not.toBeNull();
    expect(dangerItem).not.toBeNull();
  });

  it('should keep a submenu open when Dropdown.Sub is controlled with open', async () => {
    const { getByText, queryByText } = renderCUI(
      <Dropdown>
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Sub
            open
            onOpenChange={vi.fn()}
          >
            <Dropdown.Trigger sub>More</Dropdown.Trigger>
            <Dropdown.Content sub>
              <Dropdown.Item>Nested item</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown.Sub>
        </Dropdown.Content>
      </Dropdown>
    );

    await userEvent.click(getByText('Dropdown Trigger'));

    // Nothing hovers "More": the submenu is open only because `open` reached UI SDK.
    await waitFor(() => {
      expect(queryByText('Nested item')).not.toBeNull();
    });
  });

  it('should call onOpenChange when a Dropdown.Sub opens', async () => {
    const onOpenChange = vi.fn();
    const { getByText } = renderCUI(
      <Dropdown>
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Sub onOpenChange={onOpenChange}>
            <Dropdown.Trigger sub>More</Dropdown.Trigger>
            <Dropdown.Content sub>
              <Dropdown.Item>Nested item</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown.Sub>
        </Dropdown.Content>
      </Dropdown>
    );

    await userEvent.click(getByText('Dropdown Trigger'));
    await userEvent.hover(getByText('More'));

    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything());
    });
  });

  it('should render the child element as the menu item when asChild is set', async () => {
    const { getByText, getByRole } = renderCUI(
      <Dropdown>
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item asChild>
            <a href="https://docs.example/">Docs</a>
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

    await userEvent.click(getByText('Dropdown Trigger'));

    const item = getByRole('menuitem', { name: 'Docs' });
    expect(item.tagName).toBe('A');
    expect(item).toHaveAttribute('href', 'https://docs.example/');
  });

  it('should render the item icon inside the asChild element', async () => {
    const { getByText, getByRole } = renderCUI(
      <Dropdown>
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item
            asChild
            icon="user"
          >
            <a href="https://docs.example/">Docs</a>
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

    await userEvent.click(getByText('Dropdown Trigger'));

    const item = getByRole('menuitem', { name: /Docs/ });
    expect(item.tagName).toBe('A');
    // The icon is decorative, so it has no role to query by.
    expect(item.querySelector('svg')).toBeInTheDocument();
  });

  it('should reject more than one child when asChild is set', () => {
    const twoChildren = (
      // @ts-expect-error asChild takes exactly one element child
      <Dropdown.Item asChild>
        <a href="https://a.example/">A</a>
        <a href="https://b.example/">B</a>
      </Dropdown.Item>
    );
    expect(twoChildren).toBeDefined();
  });

  it('should activate an asChild link from the keyboard', async () => {
    const onLinkClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    const { getByText, getByRole } = renderCUI(
      <Dropdown>
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item asChild>
            <a
              href="https://docs.example/"
              onClick={onLinkClick}
            >
              Docs
            </a>
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

    await userEvent.click(getByText('Dropdown Trigger'));
    // A pointer open moves focus into the menu on the next frame.
    await waitFor(() => expect(getByRole('menu')).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{Enter}');

    expect(onLinkClick).toHaveBeenCalledTimes(1);
  });

  it('should mark a disabled asChild link as disabled', async () => {
    const { getByText, getByRole } = renderCUI(
      <Dropdown>
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item
            asChild
            disabled
          >
            <a href="https://docs.example/">Docs</a>
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

    await userEvent.click(getByText('Dropdown Trigger'));

    const item = getByRole('menuitem', { name: 'Docs' });
    expect(item.tagName).toBe('A');
    expect(item).toHaveAttribute('aria-disabled', 'true');
    expect(item).toHaveAttribute('data-disabled');
  });

  it('should point a ref passed to Dropdown.Item at the menu item', async () => {
    const ref = createRef<HTMLElement>();
    const { getByText, getByRole } = renderCUI(
      <Dropdown>
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item ref={ref}>Settings</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

    await userEvent.click(getByText('Dropdown Trigger'));

    expect(ref.current).toBe(getByRole('menuitem', { name: 'Settings' }));
  });

  it('should point a ref passed to an asChild Dropdown.Item at the child element', async () => {
    const ref = createRef<HTMLAnchorElement>();
    const { getByText, getByRole } = renderCUI(
      <Dropdown>
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item
            asChild
            ref={ref}
          >
            <a href="https://docs.example/">Docs</a>
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

    await userEvent.click(getByText('Dropdown Trigger'));

    const item = getByRole('menuitem', { name: 'Docs' });
    expect(item.tagName).toBe('A');
    expect(ref.current).toBe(item);
  });

  describe('item onClick', () => {
    const renderItems = (handlers: {
      onClick: () => void;
      onSelect?: (event: Event) => void;
    }) =>
      renderCUI(
        <Dropdown>
          <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
          <Dropdown.Content>
            <Dropdown.Item {...handlers}>Rename</Dropdown.Item>
            <Dropdown.Item>Delete</Dropdown.Item>
          </Dropdown.Content>
        </Dropdown>
      );

    const openAndFocusMenu = async (
      getByText: (text: string) => HTMLElement,
      getByRole: (role: string) => HTMLElement
    ) => {
      await userEvent.click(getByText('Dropdown Trigger'));
      // A pointer open moves focus into the menu on the next frame.
      await waitFor(() => expect(getByRole('menu')).toHaveFocus());
    };

    it.each([
      ['Enter', '{Enter}'],
      ['Space', ' '],
    ])('runs onClick and onSelect once when %s activates the item', async (_, key) => {
      const calls: string[] = [];
      const onClick = vi.fn(() => calls.push('click'));
      const onSelect = vi.fn(() => calls.push('select'));
      const { getByText, getByRole, queryByRole } = renderItems({ onClick, onSelect });

      await openAndFocusMenu(getByText, getByRole);
      await userEvent.keyboard(`{ArrowDown}${key}`);

      expect(calls).toEqual(['click', 'select']);
      await waitFor(() => expect(queryByRole('menu')).toBeNull());
    });

    it('runs onClick once on a pointer click', async () => {
      const onClick = vi.fn();
      const onSelect = vi.fn();
      const { getByText } = renderItems({ onClick, onSelect });

      await userEvent.click(getByText('Dropdown Trigger'));
      await userEvent.click(getByText('Rename'));

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(onSelect).toHaveBeenCalledTimes(1);
    });

    it('keeps the menu open when onSelect prevents the default on keyboard activation', async () => {
      const onClick = vi.fn();
      const onSelect = vi.fn((event: Event) => event.preventDefault());
      const { getByText, getByRole } = renderItems({ onClick, onSelect });

      await openAndFocusMenu(getByText, getByRole);
      await userEvent.keyboard('{ArrowDown}{Enter}');

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(onSelect).toHaveBeenCalledTimes(1);
      expect(getByRole('menu')).toBeInTheDocument();
    });
  });

  it('should call onEscapeKeyDown for Escape but not for the ArrowLeft that closes a submenu', async () => {
    const onEscapeKeyDown = vi.fn();
    const { getByText, getByRole, queryByText } = renderCUI(
      <Dropdown>
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Sub>
            <Dropdown.Trigger sub>More</Dropdown.Trigger>
            <Dropdown.Content
              sub
              onEscapeKeyDown={onEscapeKeyDown}
            >
              <Dropdown.Item>SubContent0</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown.Sub>
        </Dropdown.Content>
      </Dropdown>
    );
    await userEvent.click(getByText('Dropdown Trigger'));
    await waitFor(() => expect(getByRole('menu')).toHaveFocus());

    await userEvent.keyboard('{ArrowDown}{ArrowRight}');
    await waitFor(() => expect(queryByText('SubContent0')).not.toBeNull());
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(queryByText('SubContent0')).toBeNull());
    expect(onEscapeKeyDown).not.toHaveBeenCalled();

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(queryByText('SubContent0')).not.toBeNull());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(queryByText('SubContent0')).toBeNull());
    expect(onEscapeKeyDown).toHaveBeenCalledTimes(1);
    expect(onEscapeKeyDown.mock.calls[0][0].key).toBe('Escape');
  });
});
