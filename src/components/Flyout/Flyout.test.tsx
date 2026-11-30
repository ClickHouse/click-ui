import { fireEvent, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Flyout } from '@/components/Flyout';
import { renderCUI } from '@/utils/test-utils';
import { Button } from '@/components/Button';
import { Dropdown } from '@/components/Dropdown';
import type { DialogProps } from '@/components/Dialog';
import styles from './Flyout.module.css';

interface Props extends Omit<DialogProps, 'children'> {
  showClose?: boolean;
  showSeparator?: boolean;
  hasShadow?: boolean;
}

describe('Flyout', () => {
  const renderFlyout = ({ showClose, showSeparator, hasShadow, ...props }: Props) => {
    return renderCUI(
      <Flyout {...props}>
        <Flyout.Trigger>
          <Button iconLeft="user">Flyout Fixed</Button>
        </Flyout.Trigger>
        <Flyout.Content
          strategy="fixed"
          hasShadow={hasShadow}
        >
          <Flyout.Header
            title="test1"
            description="test2"
            showClose={showClose}
            showSeparator={showSeparator}
          />
          <Flyout.Body>Flyout Text</Flyout.Body>
          <Flyout.Footer>
            <Flyout.Close label="Cancel" />
            <Button type="primary">Primary Button</Button>
          </Flyout.Footer>
        </Flyout.Content>
      </Flyout>
    );
  };
  it('should open flyout on click', () => {
    const { queryByText, queryByTestId } = renderFlyout({});
    const selectTrigger = queryByText('Flyout Fixed');
    expect(selectTrigger).not.toBeNull();
    expect(queryByText('Flyout Text')).toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);

    expect(queryByText('Flyout Text')).not.toBeNull();
    expect(queryByTestId('flyout-header-close-btn')).not.toBeNull();
    expect(queryByTestId('flyout-header-separator')).not.toBeNull();
    expect(queryByText('test1')).not.toBeNull();
  });

  it('should open on updating open param', () => {
    const { queryByText } = renderFlyout({
      open: true,
    });
    expect(queryByText('Flyout Text')).not.toBeNull();
  });

  it('should close flyout on clicking close Button in header', () => {
    const { queryByText, getByTestId } = renderFlyout({});
    const selectTrigger = queryByText('Flyout Fixed');
    expect(selectTrigger).not.toBeNull();
    expect(queryByText('Flyout Text')).toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);

    expect(queryByText('Flyout Text')).not.toBeNull();
    expect(queryByText('test1')).not.toBeNull();
    fireEvent.click(getByTestId('flyout-header-close-btn'));
    expect(queryByText('Flyout Text')).toBeNull();
  });

  it('should close flyout on clicking close Button in footer', () => {
    const { queryByText, getByText } = renderFlyout({});
    const selectTrigger = queryByText('Flyout Fixed');
    expect(selectTrigger).not.toBeNull();
    expect(queryByText('Flyout Text')).toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);

    expect(queryByText('Flyout Text')).not.toBeNull();
    fireEvent.click(getByText('Cancel'));
    expect(queryByText('Flyout Text')).toBeNull();
  });

  it('should hide close when showClose is false in header', () => {
    const { queryByText, getByText, queryByTestId } = renderFlyout({
      showClose: false,
    });
    const selectTrigger = queryByText('Flyout Fixed');
    expect(selectTrigger).not.toBeNull();
    expect(queryByText('Flyout Text')).toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);
    expect(queryByTestId('flyout-header-close-btn')).toBeNull();

    expect(queryByText('Flyout Text')).not.toBeNull();
    fireEvent.click(getByText('Cancel'));
    expect(queryByText('Flyout Text')).toBeNull();
  });

  it('should hide header separator when showSeparator is false', () => {
    const { queryByText, getByText, queryByTestId } = renderFlyout({
      showSeparator: false,
    });
    const selectTrigger = queryByText('Flyout Fixed');
    expect(selectTrigger).not.toBeNull();
    expect(queryByText('Flyout Text')).toBeNull();
    selectTrigger && fireEvent.click(selectTrigger);
    expect(queryByTestId('flyout-header-separator')).toBeNull();

    expect(queryByText('Flyout Text')).not.toBeNull();
    fireEvent.click(getByText('Cancel'));
    expect(queryByText('Flyout Text')).toBeNull();
  });

  it('should merge a caller-provided className on subcomponents', () => {
    const { getByText } = renderCUI(
      <Flyout open>
        <Flyout.Content strategy="fixed">
          <Flyout.Header
            title="title"
            className="custom-header"
          />
          <Flyout.Body className="custom-body">Flyout Text</Flyout.Body>
          <Flyout.Footer className="custom-footer">
            <Flyout.Close label="Cancel" />
          </Flyout.Footer>
        </Flyout.Content>
      </Flyout>
    );

    // Caller classes are merged alongside the flyout variant classes rather
    // than overwriting them.
    expect(getByText('title').closest('.custom-header')).not.toBeNull();
    expect(getByText('Flyout Text').closest('.custom-body')).not.toBeNull();
    expect(getByText('Cancel').closest('.custom-footer')).not.toBeNull();
  });

  it('should remove shadow when hasShadow is false', () => {
    const { queryByText, getByRole } = renderFlyout({
      open: true,
      hasShadow: false,
    });

    expect(queryByText('Flyout Text')).not.toBeNull();
    // The shadow is removed via the `content_no-shadow` CSS Modules class.
    // jsdom does not load the `.module.css` stylesheet, so the computed
    // `box-shadow` is not resolvable in the unit test environment; assert the
    // modifier class is applied instead. The actual rendered no-shadow output
    // is covered byte-for-byte by the visual-regression snapshot.
    expect(getByRole('dialog')).toHaveClass(styles['content_no-shadow']);
  });

  describe('dialog behaviour', () => {
    const renderWithOutside = (
      contentProps: Partial<React.ComponentProps<typeof Flyout.Content>> = {}
    ) =>
      renderCUI(
        <>
          <Flyout>
            <Flyout.Trigger data-testid="flyout-trigger">
              <Button>Open Flyout</Button>
            </Flyout.Trigger>
            <Flyout.Content
              strategy="fixed"
              {...contentProps}
            >
              <Flyout.Header
                title="Flyout Title"
                description="Flyout Description"
              />
              <Flyout.Body>Flyout Text</Flyout.Body>
            </Flyout.Content>
          </Flyout>
          <button type="button">Outside</button>
        </>
      );

    it('keeps the trigger a plain wrapper around the focusable control', () => {
      const { getByTestId } = renderWithOutside();
      const trigger = getByTestId('flyout-trigger');

      expect(trigger.tagName).toBe('DIV');
      expect(trigger).not.toHaveAttribute('role');
      expect(trigger).not.toHaveAttribute('tabindex');
      expect(trigger).not.toHaveAttribute('type');
      expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    });

    it('is a non-modal dialog named and described by its header', async () => {
      renderWithOutside();
      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));

      const dialog = screen.getByRole('dialog', { name: 'Flyout Title' });
      expect(dialog).toHaveAccessibleDescription('Flyout Description');
      expect(dialog).not.toHaveAttribute('aria-modal');
      // The panel is laid out in the page, not in the top layer.
      expect(dialog).not.toHaveAttribute('popover');
      expect(dialog.parentElement).toBe(document.body);
    });

    it('moves focus in, closes on Escape and returns focus to the control', async () => {
      renderWithOutside();
      const control = screen.getByRole('button', { name: 'Open Flyout' });
      await userEvent.click(control);
      expect(screen.getByRole('dialog').contains(document.activeElement)).toBe(true);

      await userEvent.keyboard('{Escape}');
      expect(screen.queryByRole('dialog')).toBeNull();
      expect(control).toHaveFocus();
    });

    it('stays open on an outside press by default and reports it', async () => {
      const onInteractOutside = vi.fn();
      renderWithOutside({ onInteractOutside });
      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));

      await userEvent.click(screen.getByRole('button', { name: 'Outside' }));
      expect(onInteractOutside).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('closes on an outside press when closeOnInteractOutside is set', async () => {
      renderWithOutside({ closeOnInteractOutside: true });
      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));

      await userEvent.click(screen.getByRole('button', { name: 'Outside' }));
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('renders into the container when one is passed', async () => {
      const container = document.createElement('div');
      document.body.append(container);
      renderWithOutside({ container });
      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));

      expect(screen.getByRole('dialog').parentElement).toBe(container);
      container.remove();
    });

    it('renders a custom element passed to Flyout.Close', async () => {
      renderCUI(
        <Flyout open>
          <Flyout.Content strategy="fixed">
            <Flyout.Header title="title" />
            <Flyout.Close>
              <Button type="danger">Discard</Button>
            </Flyout.Close>
          </Flyout.Content>
        </Flyout>
      );

      expect(screen.getByRole('button', { name: 'Discard' }).className).toContain(
        'button_danger'
      );
    });

    it('names the header close button "Close"', async () => {
      renderWithOutside();
      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));

      const close = screen.getByRole('button', { name: 'Close' });
      expect(close).toBe(screen.getByTestId('flyout-header-close-btn'));
      expect(close.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    });

    it('passes the element pressed outside as the target of the outside callbacks', async () => {
      const targets: (EventTarget | null)[] = [];
      const record = (event: CustomEvent) => {
        // A common consumer pattern, which throws when `target` is null.
        targets.push((event.target as Element).closest('button'));
      };
      renderWithOutside({ onPointerDownOutside: record, onInteractOutside: record });
      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));

      const outside = screen.getByRole('button', { name: 'Outside' });
      await userEvent.click(outside);

      expect(targets).toEqual([outside, outside]);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('closes on Escape once focus has moved outside it', async () => {
      const onEscapeKeyDown = vi.fn();
      renderWithOutside({ onEscapeKeyDown });
      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));

      screen.getByRole('button', { name: 'Outside' }).focus();
      await userEvent.keyboard('{Escape}');

      expect(onEscapeKeyDown).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('stays open on Escape from outside when onEscapeKeyDown prevents the default', async () => {
      renderWithOutside({ onEscapeKeyDown: event => event.preventDefault() });
      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));

      screen.getByRole('button', { name: 'Outside' }).focus();
      await userEvent.keyboard('{Escape}');

      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('lets an open menu inside it take Escape first', async () => {
      renderCUI(
        <Flyout defaultOpen>
          <Flyout.Content strategy="fixed">
            <Flyout.Header title="Flyout Title" />
            <Flyout.Body>
              <Dropdown>
                <Dropdown.Trigger>
                  <Button>Actions</Button>
                </Dropdown.Trigger>
                <Dropdown.Content>
                  <Dropdown.Item>Rename</Dropdown.Item>
                </Dropdown.Content>
              </Dropdown>
            </Flyout.Body>
          </Flyout.Content>
        </Flyout>
      );
      await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
      expect(screen.getByRole('menu')).toBeInTheDocument();

      await userEvent.keyboard('{Escape}');
      expect(screen.queryByRole('menu')).toBeNull();
      expect(screen.getByRole('dialog')).toBeInTheDocument();

      await userEvent.keyboard('{Escape}');
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('locks page scroll while a modal flyout is open and restores it on close', async () => {
      const scroller = document.documentElement;
      const { unmount } = renderCUI(
        <Flyout modal>
          <Flyout.Trigger>
            <Button>Open Flyout</Button>
          </Flyout.Trigger>
          <Flyout.Content strategy="fixed">
            <Flyout.Header title="Flyout Title" />
          </Flyout.Content>
        </Flyout>
      );
      expect(scroller.style.overflow).toBe('');

      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));
      // UI SDK locks the page after the next paint.
      await waitFor(() => expect(scroller.style.overflow).toBe('hidden'));

      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(scroller.style.overflow).toBe(''));

      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));
      await waitFor(() => expect(scroller.style.overflow).toBe('hidden'));
      unmount();
      await waitFor(() => expect(scroller.style.overflow).toBe(''));
    });

    it('does not lock page scroll for the default non-modal flyout', async () => {
      renderWithOutside();
      await userEvent.click(screen.getByRole('button', { name: 'Open Flyout' }));
      await new Promise(resolve => setTimeout(resolve, 50));

      expect(document.documentElement.style.overflow).toBe('');
    });
  });
});
