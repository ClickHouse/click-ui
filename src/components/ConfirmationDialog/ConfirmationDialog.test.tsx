import { renderCUI } from '@/utils/test-utils';
import {
  ConfirmationDialog,
  ConfirmationDialogProps,
} from '@/components/ConfirmationDialog';
import { fireEvent, waitFor } from '@testing-library/dom';

describe('Dialog Component', () => {
  const renderDialog = (
    {
      title = 'Dialog Title',
      message = 'Are you sure you want to proceed?',
      onConfirm = () => {
        void undefined;
      },
      onCancel,
      open,
      primaryActionLabel = 'Confirm',
      secondaryActionLabel = 'Cancel',
      children,
    }: Partial<ConfirmationDialogProps> = {} as ConfirmationDialogProps
  ) =>
    renderCUI(
      <ConfirmationDialog
        title={title}
        message={message}
        onConfirm={onConfirm}
        primaryActionLabel={primaryActionLabel}
        secondaryActionLabel={secondaryActionLabel}
        onCancel={onCancel}
        open={open}
        children={children}
      />
    );

  it('renders the dialog title', () => {
    const title = 'Test dialog';
    const { getByText } = renderDialog({ title, open: true });

    expect(getByText(title).textContent).toEqual(title);
  });

  it("doesn't render the dialog title when the open prop is false", () => {
    const title = 'Test dialog';
    const { queryAllByText } = renderDialog({ title, open: false });

    expect(queryAllByText(title).length).toEqual(0);
  });

  it('renders the dialog message', () => {
    const message = 'this is a test message';
    const { getByText } = renderDialog({ message, open: true });

    expect(getByText(message).textContent).toEqual(message);
  });

  it('renders the dialog primary action label', () => {
    const primaryActionLabel = 'Action';
    const { getByText } = renderDialog({ primaryActionLabel, open: true });

    expect(getByText(primaryActionLabel).textContent).toEqual(primaryActionLabel);
  });

  it('closes the dialog on primary action click', () => {
    const title = 'Dialog Title';
    const primaryActionLabel = 'PrimaryAction';

    let open = true;
    const { getByText, queryAllByText } = renderDialog({
      title,
      primaryActionLabel,
      open,
      onCancel: () => (open = false),
    });

    expect(queryAllByText(title).length).toEqual(1);
    const primaryBtn = getByText(primaryActionLabel);
    fireEvent.click(primaryBtn);
    expect(open).toEqual(false);
  });

  it('executes the primary action on primary action click', () => {
    let counter = 0;
    const title = 'Dialog Title';
    const primaryActionLabel = 'PrimaryAction';
    const onConfirm = () => counter++;

    const { getByText } = renderDialog({
      title,
      primaryActionLabel,
      onConfirm,
      open: true,
    });

    const primaryBtn = getByText(primaryActionLabel);
    fireEvent.click(primaryBtn);
    expect(counter).toEqual(1);
  });

  it('renders the dialog secondary action label', () => {
    const secondaryActionLabel = 'SecondaryAction';
    const { getByText } = renderDialog({ secondaryActionLabel, open: true });

    expect(getByText(secondaryActionLabel).textContent).toEqual(secondaryActionLabel);
  });

  it('closes the dialog on secondary action click', () => {
    const title = 'Dialog Title';
    const secondaryActionLabel = 'SecondaryAction';

    let open = true;
    const { getByText, queryAllByText } = renderDialog({
      title,
      secondaryActionLabel,
      open,
      onCancel: () => (open = false),
    });

    expect(queryAllByText(title).length).toEqual(1);
    const secondaryActionBtn = getByText(secondaryActionLabel);
    fireEvent.click(secondaryActionBtn);
    expect(open).toEqual(false);
  });

  it('fails to render in case you provide both children and message props', () => {
    const children = <div>test</div>;
    const message = 'this is a test message';
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => renderDialog({ children, message, open: true })).toThrow(
      "You can't pass children and message props at the same time"
    );

    spy.mockRestore();
  });

  it('focuses the confirm button when dialog opens', async () => {
    const { getByTestId } = renderDialog({ open: true });
    const confirmButton = getByTestId('confirm-action-button');

    expect(document.activeElement).toBe(confirmButton);
  });

  it('keeps focus on the confirm button after the dialog settles', async () => {
    const { getByTestId } = renderDialog({ open: true });
    const confirmButton = getByTestId('confirm-action-button');

    // UI SDK moves focus into the dialog after it mounts; it must pick the
    // primary action, not the first focusable element.
    await new Promise(resolve => setTimeout(resolve, 50));
    await waitFor(() => expect(document.activeElement).toBe(confirmButton));
  });

  it.each([['loading'], ['disabled']] as const)(
    'focuses the cancel button when the confirm button is %s',
    async state => {
      const { getByTestId } = renderCUI(
        <ConfirmationDialog
          open
          title="Dialog Title"
          message="Are you sure you want to proceed?"
          {...{ [state]: true }}
        />
      );

      await new Promise(resolve => setTimeout(resolve, 50));
      await waitFor(() => expect(getByTestId('cancel-action-button')).toHaveFocus());
      expect(getByTestId('confirm-action-button')).toBeDisabled();
    }
  );

  it('does not focus when dialog is closed', () => {
    const { queryByTestId } = renderDialog({ open: false });
    expect(queryByTestId('confirm-action-button')).toBeNull();
  });

  it('calls onCancel when Escape is pressed', () => {
    const onCancel = vi.fn();
    const { getByRole } = renderDialog({ open: true, onCancel });

    fireEvent.keyDown(getByRole('dialog'), { key: 'Escape' });
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('names the dialog from its title', () => {
    const { getByRole } = renderDialog({ title: 'Delete table', open: true });

    expect(getByRole('dialog', { name: 'Delete table' })).toHaveAttribute(
      'aria-modal',
      'true'
    );
  });
});
