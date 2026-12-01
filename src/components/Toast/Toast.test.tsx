import { StrictMode, useEffect, useState } from 'react';
import { act, render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Toast, ToastProvider } from './Toast';
import { Dialog } from '@/components/Dialog';
import { renderCUI } from '@/utils/test-utils';
import { useToast } from '@/hooks/useToast';
import { createToast as emitToast } from './toastEmitter';
import type { ToastProps } from './Toast.types';

const ToastTrigger = () => {
  const { createToast } = useToast();
  return (
    <button onClick={() => createToast({ title: 'Toast title', duration: 100000 })}>
      Make toast
    </button>
  );
};

const isHiddenFromAccessibilityTree = (node: Element | null) => {
  expect(node).not.toBeNull();
  for (let el = node; el; el = el.parentElement) {
    if (el.getAttribute('aria-hidden') === 'true') {
      return true;
    }
  }
  return false;
};

const openToast = () => {
  fireEvent.click(screen.getByText('Make toast'));
  return screen.getByText('Toast title');
};

describe('Toast', () => {
  // UI SDK's live regions sit on the body and outlive a test's unmount.
  afterEach(() => {
    document.querySelectorAll('[data-ui-sdk-announcer]').forEach(region => {
      region.textContent = '';
    });
  });

  const renderWithModal = () =>
    renderCUI(
      <>
        <ToastTrigger />
        <Dialog>
          <Dialog.Trigger>
            <div>Open Dialog</div>
          </Dialog.Trigger>
          <Dialog.Content title="Modal">Modal body</Dialog.Content>
        </Dialog>
      </>
    );

  it('stays in the accessibility tree when a modal opens over it', () => {
    renderWithModal();
    const toast = openToast();
    fireEvent.click(screen.getByText('Open Dialog'));

    expect(screen.getByText('Modal body')).toBeTruthy();
    expect(isHiddenFromAccessibilityTree(toast)).toBe(false);
  });

  it('stays in the accessibility tree when raised while a modal is open', () => {
    renderWithModal();
    fireEvent.click(screen.getByText('Open Dialog'));
    const toast = openToast();

    expect(screen.getByText('Modal body')).toBeTruthy();
    expect(isHiddenFromAccessibilityTree(toast)).toBe(false);
  });

  it('accepts readonly actions', () => {
    const actions = [{ label: 'Undo', altText: 'Undo the change' }] as const;
    const ActionsTrigger = () => {
      const { createToast } = useToast();
      return (
        <button onClick={() => createToast({ title: 'Toast title', actions })}>
          Make toast
        </button>
      );
    };
    renderCUI(<ActionsTrigger />);
    openToast();

    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument();
  });

  const renderTrigger = (toast: ToastProps) => {
    const Trigger = () => {
      const { createToast } = useToast();
      return <button onClick={() => createToast(toast)}>Make toast</button>;
    };
    return renderCUI(<Trigger />);
  };

  const announcer = (priority: 'assertive' | 'polite') =>
    document.querySelector(
      priority === 'assertive'
        ? '[data-ui-sdk-announcer="assertive"]'
        : '[data-ui-sdk-announcer=""]'
    );

  it('names the toast by its title and describes it by its description', () => {
    renderTrigger({ title: 'Toast title', description: 'Toast description' });
    openToast();

    const toast = screen.getByRole('listitem');
    expect(toast).toHaveAccessibleName('Toast title');
    expect(toast).toHaveAccessibleDescription('Toast description');
    expect(screen.getByRole('region', { name: 'Notifications' })).toContainElement(toast);
  });

  it('announces a toast assertively through a live region', async () => {
    renderTrigger({ title: 'Toast title', description: 'Toast description' });
    openToast();

    await waitFor(() => {
      expect(announcer('assertive')).toHaveTextContent('Toast title');
    });
    expect(announcer('assertive')).toHaveAttribute('aria-live', 'assertive');
    expect(announcer('assertive')).toHaveTextContent('Toast description');
  });

  it('announces a background toast politely', async () => {
    renderTrigger({ title: 'Toast title', toastType: 'background' });
    openToast();

    await waitFor(() => {
      expect(announcer('polite')).toHaveTextContent('Toast title');
    });
    expect(announcer('polite')).toHaveAttribute('aria-live', 'polite');
  });

  it('closes from the close button and reports it', async () => {
    const onOpenChange = vi.fn();
    renderTrigger({ title: 'Toast title', duration: 100000, onOpenChange });
    openToast();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));

    await waitFor(() => {
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('runs an action and closes the toast', async () => {
    const onClick = vi.fn();
    renderTrigger({
      title: 'Toast title',
      duration: 100000,
      actions: [
        { label: 'Undo', altText: 'Undo the change', type: 'secondary', onClick },
      ],
    });
    openToast();
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));

    expect(onClick).toHaveBeenCalledTimes(1);
    await waitFor(() => {
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });
  });

  it('closes on Escape', async () => {
    renderTrigger({ title: 'Toast title', duration: 100000 });
    openToast();
    fireEvent.keyDown(screen.getByRole('listitem'), { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });
  });

  it('closes after its duration', async () => {
    renderTrigger({ title: 'Toast title', duration: 50 });
    openToast();

    await waitFor(() => {
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });
  });

  it('shows a toast from the standalone createToast', () => {
    renderCUI(<div />);
    act(() => emitToast({ title: 'Emitted toast', type: 'success' }));

    expect(screen.getByText('Emitted toast')).toBeInTheDocument();
  });

  it('updates a toast created again with the same id', () => {
    renderCUI(<div />);
    act(() => emitToast({ id: 'upload', title: 'Uploading' }));
    act(() => emitToast({ id: 'upload', title: 'Uploaded' }));

    expect(screen.queryByText('Uploading')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText('Uploaded')).toBeInTheDocument();
  });

  it('writes the id on the toast element', () => {
    renderCUI(<div />);
    act(() => emitToast({ id: 'upload', title: 'Uploading' }));

    expect(screen.getByRole('listitem')).toHaveAttribute('id', 'upload');
    expect(screen.getByRole('listitem')).toHaveAccessibleName('Uploading');
  });

  it('keeps the props of the Radix-based Toast off the toast element', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    renderCUI(<div />);
    act(() =>
      emitToast({
        title: 'Toast title',
        open: true,
        defaultOpen: true,
        forceMount: true,
        onPause: () => {},
        onResume: () => {},
        onSwipeStart: () => {},
        onSwipeMove: () => {},
        onSwipeEnd: () => {},
        onSwipeCancel: () => {},
        onEscapeKeyDown: () => {},
      })
    );

    const toast = screen.getByRole('listitem');
    expect(toast).not.toHaveAttribute('open');
    expect(toast).not.toHaveAttribute('defaultopen');
    expect(toast).not.toHaveAttribute('forcemount');
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });

  describe('Toast component', () => {
    it('shows a toast while it is mounted', () => {
      const { rerender } = renderCUI(
        <Toast
          title="Saved"
          description="All changes are stored"
          type="success"
          duration={100000}
          onClose={() => {}}
        />
      );
      const toast = screen.getByRole('listitem');
      expect(toast).toHaveAccessibleName('Saved');
      expect(toast).toHaveAccessibleDescription('All changes are stored');
      expect(screen.getByRole('region', { name: 'Notifications' })).toContainElement(
        toast
      );

      rerender(<div />);
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });

    it('throws a clear error outside a provider', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {});
      expect(() => render(<Toast title="Saved" />)).toThrow(
        'Toast must be rendered inside a ToastProvider or ClickUIProvider.'
      );
      error.mockRestore();
    });

    it('follows its props without adding a toast', () => {
      const { rerender } = renderCUI(
        <Toast
          title="Uploading"
          duration={100000}
        />
      );
      rerender(
        <Toast
          title="Uploaded"
          description={<span>3 files</span>}
          duration={100000}
          actions={[{ label: 'Open', altText: 'Open the folder' }]}
        />
      );

      expect(screen.getAllByRole('listitem')).toHaveLength(1);
      expect(screen.getByRole('listitem')).toHaveAccessibleName('Uploaded');
      expect(screen.getByText('3 files')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
    });

    it('calls onClose and onOpenChange when the user closes it, and stays closed', async () => {
      const onClose = vi.fn();
      const onOpenChange = vi.fn();
      const { rerender } = renderCUI(
        <Toast
          title="Saved"
          duration={100000}
          onClose={onClose}
          onOpenChange={onOpenChange}
        />
      );
      fireEvent.click(screen.getByRole('button', { name: 'Close' }));

      await waitFor(() => {
        expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
      });
      expect(onClose).toHaveBeenCalledExactlyOnceWith(false);
      expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);

      rerender(
        <Toast
          title="Saved"
          duration={100000}
          onClose={onClose}
          onOpenChange={onOpenChange}
        />
      );
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });

    it('does not call onClose when it unmounts', () => {
      const onClose = vi.fn();
      const { rerender } = renderCUI(
        <Toast
          title="Saved"
          onClose={onClose}
        />
      );
      rerender(<div />);

      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
      expect(onClose).not.toHaveBeenCalled();
    });

    it('hides with open={false}', () => {
      const { rerender } = renderCUI(
        <Toast
          title="Saved"
          open={false}
        />
      );
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
      rerender(
        <Toast
          title="Saved"
          open
        />
      );
      expect(screen.getByRole('listitem')).toHaveAccessibleName('Saved');
    });

    it('shows one toast under StrictMode', () => {
      const onClose = vi.fn();
      render(
        <StrictMode>
          <ToastProvider>
            <Toast
              title="Saved"
              onClose={onClose}
            />
          </ToastProvider>
        </StrictMode>
      );

      expect(screen.getAllByRole('listitem')).toHaveLength(1);
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe('provider teardown', () => {
    const ToastOnMount = ({
      onOpenChange,
    }: {
      onOpenChange: (open: boolean) => void;
    }) => {
      const { createToast } = useToast();
      useEffect(() => {
        createToast({ title: 'Welcome', duration: 100000, onOpenChange });
      }, [createToast, onOpenChange]);
      return null;
    };

    it('keeps a toast created in a mount effect, once, under StrictMode', async () => {
      const onOpenChange = vi.fn();
      render(
        <StrictMode>
          <ToastProvider>
            <ToastOnMount onOpenChange={onOpenChange} />
          </ToastProvider>
        </StrictMode>
      );
      // Past the tick in which the provider tells a StrictMode remount from an unmount.
      await act(async () => {});

      expect(screen.getAllByRole('listitem')).toHaveLength(1);
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('shows two toasts that say the same when created in different ticks', async () => {
      renderCUI(<div />);
      act(() => emitToast({ title: 'Saved' }));
      await act(async () => {});
      act(() => emitToast({ title: 'Saved' }));

      expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });

    it('does not call onOpenChange when the provider unmounts', async () => {
      const onOpenChange = vi.fn();
      const App = () => {
        const [isShown, setIsShown] = useState(true);
        return (
          <>
            <button onClick={() => setIsShown(false)}>Leave</button>
            {isShown && (
              <ToastProvider>
                <ToastOnMount onOpenChange={onOpenChange} />
              </ToastProvider>
            )}
          </>
        );
      };
      render(<App />);
      expect(screen.getByRole('listitem')).toHaveAccessibleName('Welcome');

      fireEvent.click(screen.getByText('Leave'));
      await act(async () => {});

      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
      expect(onOpenChange).not.toHaveBeenCalled();
    });
  });
});
