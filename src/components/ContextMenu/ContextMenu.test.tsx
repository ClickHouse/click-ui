import { fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContextMenu } from '@/components/ContextMenu';
import type { ContextMenuProps } from '@/components/ContextMenu';
import { renderCUI } from '@/utils/test-utils';

interface Props extends ContextMenuProps {
  disabled?: boolean;
}

describe('ContextMenu', () => {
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
    global.DOMRect = class DOMRect {
      bottom = 0;
      left = 0;
      right = 0;
      top = 0;
      constructor(
        public x = 0,
        public y = 0,
        public width = 0,
        public height = 0
      ) {}
      static fromRect(other?: DOMRectInit): DOMRect {
        return new DOMRect(other?.x, other?.y, other?.width, other?.height);
      }
      toJSON() {
        return JSON.stringify(this);
      }
    };
  });
  const renderContextMenu = ({ disabled, ...props }: Props) =>
    renderCUI(
      <ContextMenu {...props}>
        <ContextMenu.Trigger disabled={disabled}>
          <div>ContextMenu Trigger</div>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Group>
            <ContextMenu.Item>Content0</ContextMenu.Item>
          </ContextMenu.Group>
          <ContextMenu.Item>Content1 long text content</ContextMenu.Item>
          <ContextMenu.Sub>
            <ContextMenu.SubTrigger>Hover over</ContextMenu.SubTrigger>
            <ContextMenu.Content sub>
              <ContextMenu.Item>SubContent0</ContextMenu.Item>
              <ContextMenu.Item>SubContent1</ContextMenu.Item>
            </ContextMenu.Content>
          </ContextMenu.Sub>
          <ContextMenu.Item>Content2</ContextMenu.Item>
          <ContextMenu.Item disabled>Content3</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>
    );

  it('should open menu on rightclick', () => {
    const { getByText } = renderContextMenu({});
    const contextMenuTrigger = getByText('ContextMenu Trigger');
    expect(contextMenuTrigger).not.toBeNull();
    fireEvent.contextMenu(contextMenuTrigger);
    expect(getByText('Content0')).not.toBeNull();
  });

  it('should not open disabled contextMenu on pointer', () => {
    const { getByText, queryByText } = renderContextMenu({
      disabled: true,
    });
    const contextMenuTrigger = getByText('ContextMenu Trigger');
    fireEvent.contextMenu(contextMenuTrigger);
    expect(queryByText('Content0')).toBeNull();
  });

  it('should close contextMenu on clicking outside content', async () => {
    const { getByText, queryByText } = renderContextMenu({});
    const contextMenuTrigger = getByText('ContextMenu Trigger');
    fireEvent.contextMenu(contextMenuTrigger);
    expect(queryByText('Content0')).not.toBeNull();
    fireEvent.click(document, {
      ctrlKey: false,
      button: 0,
    });
    await waitFor(() => {
      expect(queryByText('Content1')).toBeNull();
    });
  });

  it('should close contextMenu on selecting item', () => {
    const { getByText, queryByText } = renderContextMenu({});
    const contextMenuTrigger = getByText('ContextMenu Trigger');
    expect(contextMenuTrigger).not.toBeNull();
    fireEvent.contextMenu(contextMenuTrigger);
    expect(getByText('Content0')).not.toBeNull();
    const item = queryByText('Content0');
    expect(item).not.toBeNull();
    item && fireEvent.click(item);
    expect(item).not.toBeNull();
    expect(queryByText('Content1')).toBeNull();
  });

  it('should open submenu contextMenu on selecting item with subcontent', async () => {
    const { getByText, queryByText } = renderContextMenu({});
    const contextMenuTrigger = getByText('ContextMenu Trigger');
    expect(contextMenuTrigger).not.toBeNull();
    fireEvent.contextMenu(contextMenuTrigger);

    expect(queryByText('Content0')).not.toBeNull();
    const item = getByText('Hover over');
    expect(item).not.toBeNull();
    await userEvent.hover(item);
    await waitFor(() => {
      expect(queryByText('SubContent0')).not.toBeNull();
    });
    expect(item).not.toBeNull();
  });

  it('should close contextMenu on selecting sub item', async () => {
    const { getByText, queryByText } = renderContextMenu({});
    const contextMenuTrigger = getByText('ContextMenu Trigger');
    fireEvent.contextMenu(contextMenuTrigger);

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

  it('should not close contextMenu on selecting disabled item', () => {
    const { getByText, queryByText } = renderContextMenu({});
    const contextMenuTrigger = getByText('ContextMenu Trigger');
    fireEvent.contextMenu(contextMenuTrigger);

    expect(queryByText('Content3')).not.toBeNull();
    const item = queryByText('Content3');
    expect(item).not.toBeNull();
    item && fireEvent.pointerDown(item);
    expect(item).not.toBeNull();
    expect(queryByText('Content2')).not.toBeNull();
  });

  it('should render item with danger type', () => {
    const { getByText, queryByText } = renderCUI(
      <ContextMenu>
        <ContextMenu.Trigger>
          <div>ContextMenu Trigger</div>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item type="default">Default Item</ContextMenu.Item>
          <ContextMenu.Item type="danger">Danger Item</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>
    );

    const contextMenuTrigger = getByText('ContextMenu Trigger');
    fireEvent.contextMenu(contextMenuTrigger);

    const defaultItem = queryByText('Default Item');
    const dangerItem = queryByText('Danger Item');

    expect(defaultItem).not.toBeNull();
    expect(dangerItem).not.toBeNull();
  });

  it.each([
    ['Enter', '{Enter}'],
    ['Space', ' '],
  ])('runs an item onClick and onSelect once when %s activates it', async (_, key) => {
    const onClick = vi.fn();
    const onSelect = vi.fn();
    const { getByText, getByRole, queryByRole } = renderCUI(
      <ContextMenu>
        <ContextMenu.Trigger>
          <div>ContextMenu Trigger</div>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item
            onClick={onClick}
            onSelect={onSelect}
          >
            Rename
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>
    );

    fireEvent.contextMenu(getByText('ContextMenu Trigger'));
    // A context menu opens with focus on its first item.
    await waitFor(() => expect(getByRole('menuitem', { name: 'Rename' })).toHaveFocus());
    await userEvent.keyboard(key);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(queryByRole('menu')).toBeNull());
  });

  it('runs an item onClick once on a pointer click', () => {
    const onClick = vi.fn();
    const { getByText } = renderCUI(
      <ContextMenu>
        <ContextMenu.Trigger>
          <div>ContextMenu Trigger</div>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item onClick={onClick}>Rename</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>
    );

    fireEvent.contextMenu(getByText('ContextMenu Trigger'));
    fireEvent.click(getByText('Rename'));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
