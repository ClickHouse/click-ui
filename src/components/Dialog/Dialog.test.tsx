import { screen } from '@testing-library/react';
import { DialogProps } from '@/components/Dialog';
import { Dialog } from '@/components/Dialog';
import { fireEvent } from '@testing-library/react';
import { renderCUI } from '@/utils/test-utils';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components/Button';

describe('Dialog Component', () => {
  const renderDialog = (props: Omit<DialogProps, 'children'>) =>
    renderCUI(
      <Dialog {...props}>
        <Dialog.Trigger>
          <div>Open Dialog</div>
        </Dialog.Trigger>
        <Dialog.Close label="Close" />
        <Dialog.Content title="Test Dialog">Test Content</Dialog.Content>
      </Dialog>
    );

  it('renders the dialog content with title', () => {
    const { getByText } = renderDialog({});
    const dialogTrigger = getByText('Open Dialog');
    expect(dialogTrigger).not.toBeNull();
    fireEvent.click(dialogTrigger);

    const dialogTitle = screen.getByText('Test Dialog');
    const dialogContent = screen.getByText('Test Content');

    expect(dialogTitle).toBeTruthy();
    expect(dialogContent).toBeTruthy();
  });

  it('closes the dialog when close button is clicked', () => {
    const { getByText } = renderDialog({});
    const dialogTrigger = getByText('Open Dialog');
    expect(dialogTrigger).not.toBeNull();
    fireEvent.click(dialogTrigger);

    const DialogClose = screen.getByText('Close');
    fireEvent.click(DialogClose);

    const dialogTitle = screen.queryByText('Test Dialog');
    const dialogContent = screen.queryByText('Test Content');

    expect(dialogTitle).toBeFalsy();
    expect(dialogContent).toBeFalsy();
  });

  it('renders the dialog with no title', () => {
    renderCUI(
      <Dialog>
        <Dialog.Trigger>
          <div>Open Dialog</div>
        </Dialog.Trigger>
        <Dialog.Content>Test Content</Dialog.Content>
      </Dialog>
    );
    const dialogTrigger = screen.getByText('Open Dialog');
    fireEvent.click(dialogTrigger);
    expect(screen.queryByText('Test Dialog')).toBeFalsy();
    expect(screen.getByText('Test Content')).toBeTruthy();
  });

  it('renders the dialog with no title and showClose false', () => {
    renderCUI(
      <Dialog>
        <Dialog.Trigger>
          <div>Open Dialog</div>
        </Dialog.Trigger>
        <Dialog.Content showClose={false}>Test Content</Dialog.Content>
      </Dialog>
    );
    const dialogTrigger = screen.getByText('Open Dialog');
    fireEvent.click(dialogTrigger);
    expect(screen.queryByText('Test Dialog')).toBeFalsy();
    expect(screen.getByText('Test Content')).toBeTruthy();
    // Should not render close button
    expect(screen.queryByRole('button', { name: /close/i })).toBeFalsy();
  });

  it('renders the dialog with reducePadding set to true', () => {
    renderCUI(
      <Dialog>
        <Dialog.Trigger>
          <div>Open Dialog</div>
        </Dialog.Trigger>
        <Dialog.Content
          reducePadding={true}
          title="Test Dialog"
        >
          Test Content
        </Dialog.Content>
      </Dialog>
    );
    const dialogTrigger = screen.getByText('Open Dialog');
    fireEvent.click(dialogTrigger);
    expect(screen.getByText('Test Dialog')).toBeTruthy();
    expect(screen.getByText('Test Content')).toBeTruthy();
    // Padding is not directly testable, but component should render as normal
  });

  describe('modal behaviour', () => {
    const renderWithButtonTrigger = (
      contentProps: Partial<React.ComponentProps<typeof Dialog.Content>> = {},
      onOpenChange?: (open: boolean) => void
    ) =>
      renderCUI(
        <>
          <Dialog onOpenChange={onOpenChange}>
            <Dialog.Trigger asChild>
              <Button>Open Dialog</Button>
            </Dialog.Trigger>
            <Dialog.Content
              title="Test Dialog"
              description="Test Description"
              showClose
              {...contentProps}
            >
              <Dialog.Close label="Done" />
            </Dialog.Content>
          </Dialog>
          <button type="button">Outside</button>
        </>
      );

    it('names and describes the dialog from its title and description', async () => {
      renderWithButtonTrigger();
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));

      const dialog = screen.getByRole('dialog', { name: 'Test Dialog' });
      expect(dialog).toHaveAccessibleDescription('Test Description');
      expect(dialog).toHaveAttribute('aria-modal', 'true');
    });

    it('keeps the Button variant when the trigger and close render as Button', async () => {
      renderWithButtonTrigger();
      const trigger = screen.getByRole('button', { name: 'Open Dialog' });
      // UI SDK's `type="button"` must not reach Button, whose `type` is its variant.
      expect(trigger.className).toContain('button_primary');
      expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');

      await userEvent.click(trigger);
      expect(screen.getByRole('button', { name: 'Done' }).className).toContain(
        'button_secondary'
      );
    });

    it('moves focus into the dialog, closes on Escape and returns focus to the trigger', async () => {
      const onOpenChange = vi.fn();
      renderWithButtonTrigger({}, onOpenChange);
      const trigger = screen.getByRole('button', { name: 'Open Dialog' });
      await userEvent.click(trigger);

      const dialog = screen.getByRole('dialog');
      expect(dialog.contains(document.activeElement)).toBe(true);

      await userEvent.keyboard('{Escape}');
      expect(screen.queryByRole('dialog')).toBeNull();
      expect(onOpenChange).toHaveBeenLastCalledWith(
        false,
        expect.objectContaining({ reason: 'escape-key' })
      );
      expect(trigger).toHaveFocus();
    });

    it('stays open when onEscapeKeyDown prevents the default', async () => {
      const onOpenChange = vi.fn();
      const onEscapeKeyDown = vi.fn((event: KeyboardEvent) => event.preventDefault());
      renderWithButtonTrigger({ onEscapeKeyDown }, onOpenChange);
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));
      onOpenChange.mockClear();

      await userEvent.keyboard('{Escape}');
      expect(onEscapeKeyDown).toHaveBeenCalledTimes(1);
      expect(onOpenChange).not.toHaveBeenCalled();
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('closes on Escape when onEscapeKeyDown does not prevent the default', async () => {
      const onEscapeKeyDown = vi.fn();
      renderWithButtonTrigger({ onEscapeKeyDown });
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));

      await userEvent.keyboard('{Escape}');
      expect(onEscapeKeyDown).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('closes on an outside press unless onInteractOutside prevents the default', async () => {
      const onInteractOutside = vi.fn();
      renderWithButtonTrigger({ onInteractOutside });
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));

      onInteractOutside.mockImplementationOnce((event: CustomEvent) =>
        event.preventDefault()
      );
      await userEvent.click(screen.getByRole('button', { name: 'Outside' }));
      expect(onInteractOutside).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('dialog')).toBeInTheDocument();

      await userEvent.click(screen.getByRole('button', { name: 'Outside' }));
      expect(onInteractOutside).toHaveBeenCalledTimes(2);
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('calls onClose from the header close button', async () => {
      const onClose = vi.fn();
      renderWithButtonTrigger({ onClose });
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));

      const dialog = screen.getByRole('dialog');
      const headerClose = dialog.querySelector('button');
      expect(headerClose).not.toBeNull();
      await userEvent.click(headerClose as HTMLButtonElement);
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('renders into the container when one is passed', async () => {
      const container = document.createElement('div');
      document.body.append(container);
      renderWithButtonTrigger({ container });
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));

      expect(container.contains(screen.getByRole('dialog'))).toBe(true);
      container.remove();
    });

    it('names the header close button "Close" and puts its test id on the button', async () => {
      renderWithButtonTrigger();
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));

      const close = screen.getByRole('button', { name: 'Close' });
      expect(close).toBe(screen.getByTestId('click-dialog-close'));
      expect(close.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    });

    it('passes the element pressed outside as the target of the outside callbacks', async () => {
      const targets: (EventTarget | null)[] = [];
      const record = (event: CustomEvent) => {
        // A common consumer pattern, which throws when `target` is null.
        targets.push((event.target as Element).closest('button'));
      };
      renderWithButtonTrigger({
        onPointerDownOutside: record,
        onInteractOutside: record,
      });
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));

      const outside = screen.getByRole('button', { name: 'Outside' });
      await userEvent.click(outside);

      expect(targets).toEqual([outside, outside]);
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('passes the real key event, not yet prevented, to onEscapeKeyDown', async () => {
      const seen: { target: EventTarget | null; prevented: boolean; key: string }[] = [];
      renderWithButtonTrigger({
        onEscapeKeyDown: event =>
          seen.push({
            target: event.target,
            prevented: event.defaultPrevented,
            key: event.key,
          }),
      });
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));
      const focused = document.activeElement;

      await userEvent.keyboard('{Escape}');

      expect(seen).toEqual([{ target: focused, prevented: false, key: 'Escape' }]);
    });

    it('leaves focus off the trigger when onCloseAutoFocus prevents the default', async () => {
      const onCloseAutoFocus = vi.fn((event: Event) => event.preventDefault());
      renderWithButtonTrigger({ onCloseAutoFocus });
      const trigger = screen.getByRole('button', { name: 'Open Dialog' });
      await userEvent.click(trigger);

      await userEvent.keyboard('{Escape}');

      expect(screen.queryByRole('dialog')).toBeNull();
      expect(onCloseAutoFocus).toHaveBeenCalledTimes(1);
      expect(trigger).not.toHaveFocus();
    });

    it('keeps focus where onCloseAutoFocus moved it', async () => {
      renderWithButtonTrigger({
        onCloseAutoFocus: event => {
          event.preventDefault();
          screen.getByRole('button', { name: 'Outside' }).focus();
        },
      });
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));

      await userEvent.keyboard('{Escape}');

      expect(screen.getByRole('button', { name: 'Outside' })).toHaveFocus();
    });
  });

  describe('non-modal', () => {
    const renderNonModal = (
      contentProps: Partial<React.ComponentProps<typeof Dialog.Content>> = {},
      onOpenChange?: (open: boolean) => void
    ) =>
      renderCUI(
        <>
          <Dialog
            modal={false}
            onOpenChange={onOpenChange}
          >
            <Dialog.Trigger asChild>
              <Button>Open Dialog</Button>
            </Dialog.Trigger>
            <Dialog.Content
              title="Test Dialog"
              {...contentProps}
            >
              <Dialog.Close label="Done" />
            </Dialog.Content>
          </Dialog>
          <button type="button">Outside</button>
        </>
      );

    it('closes on Escape once focus has moved outside it', async () => {
      const onOpenChange = vi.fn();
      const onEscapeKeyDown = vi.fn();
      renderNonModal({ onEscapeKeyDown }, onOpenChange);
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));
      onOpenChange.mockClear();

      screen.getByRole('button', { name: 'Outside' }).focus();
      await userEvent.keyboard('{Escape}');

      expect(onEscapeKeyDown).toHaveBeenCalledTimes(1);
      expect(onOpenChange).toHaveBeenCalledTimes(1);
      expect(onOpenChange).toHaveBeenCalledWith(
        false,
        expect.objectContaining({ reason: 'escape-key' })
      );
      expect(screen.queryByRole('dialog')).toBeNull();

      // The listener is gone once the dialog has closed.
      await userEvent.keyboard('{Escape}');
      expect(onOpenChange).toHaveBeenCalledTimes(1);
    });

    it('stays open on Escape from outside when onEscapeKeyDown prevents the default', async () => {
      const onOpenChange = vi.fn();
      renderNonModal({ onEscapeKeyDown: event => event.preventDefault() }, onOpenChange);
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));
      onOpenChange.mockClear();

      screen.getByRole('button', { name: 'Outside' }).focus();
      await userEvent.keyboard('{Escape}');

      expect(onOpenChange).not.toHaveBeenCalled();
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('closes once on Escape while focus is inside it', async () => {
      const onOpenChange = vi.fn();
      const onEscapeKeyDown = vi.fn();
      renderNonModal({ onEscapeKeyDown }, onOpenChange);
      await userEvent.click(screen.getByRole('button', { name: 'Open Dialog' }));
      onOpenChange.mockClear();

      await userEvent.keyboard('{Escape}');

      expect(onEscapeKeyDown).toHaveBeenCalledTimes(1);
      expect(onOpenChange).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  });
});
