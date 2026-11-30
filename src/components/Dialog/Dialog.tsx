import {
  createDialogController,
  Dialog as SdkDialog,
  DialogBackdrop,
  DialogClose as SdkDialogClose,
  DialogContent as SdkDialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger as SdkDialogTrigger,
} from '@ui-sdk/react/dialog';
import { isValidElement, useMemo, useRef } from 'react';
import { Button, ButtonProps } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Spacer } from '@/components/Spacer';
import { CrossButton } from '@/components/CrossButton';
import { cn, cva } from '@/lib/cva';
import { DialogContentProps, DialogProps, DialogTriggerProps } from './Dialog.types';
import { useResolvedPortalContainer } from '@/providers/PortalContext';
import {
  allowsDismissal,
  DialogCompatContext,
  DialogDismissHandlers,
  DialogEscapeListener,
  renderAsChild,
  useDialogDismissHandlers,
  useDialogFocusProps,
  useDialogModal,
} from './dialogCompat';
import styles from './Dialog.module.css';

export const Dialog = ({
  children,
  modal = true,
  onOpenChange,
  ...props
}: DialogProps) => {
  const dismissHandlers = useRef<DialogDismissHandlers>({});
  const controller = useMemo(() => createDialogController(), []);
  const context = useMemo(
    () => ({ modal, dismissHandlers, controller }),
    [modal, controller]
  );

  return (
    <SdkDialog
      {...props}
      controller={controller}
      modal={modal}
      // Radix closed non-modal dialogs on an outside press too; the content's
      // dismissal callbacks decide whether the close goes ahead.
      closeOnOutsidePress
      onOpenChange={(open, details) => {
        if (!open && !allowsDismissal(details, dismissHandlers.current)) {
          details.cancel();
          return;
        }
        onOpenChange?.(open, details);
      }}
    >
      <DialogCompatContext.Provider value={context}>
        {children}
      </DialogCompatContext.Provider>
    </SdkDialog>
  );
};

const DialogTrigger = ({
  children,
  asChild,
  className,
  ...props
}: DialogTriggerProps) => {
  if (asChild && isValidElement<Record<string, unknown>>(children)) {
    return (
      <SdkDialogTrigger
        {...props}
        className={className}
        render={renderAsChild(children)}
      />
    );
  }

  return (
    <SdkDialogTrigger
      {...props}
      className={cn(styles.trigger, className)}
    >
      {children}
    </SdkDialogTrigger>
  );
};

DialogTrigger.displayName = 'DialogTrigger';
Dialog.Trigger = DialogTrigger;

const DialogClose = ({ label = 'Close', type = 'secondary', ...props }: ButtonProps) => (
  <SdkDialogClose
    render={renderAsChild(
      <Button
        type={type}
        label={label}
        {...props}
      />
    )}
  />
);

DialogClose.displayName = 'DialogClose';
Dialog.Close = DialogClose;

const contentAreaVariants = cva(styles.content, {
  variants: {
    reducePadding: {
      true: styles['content_reduce-padding'],
    },
  },
});

const titleAreaVariants = cva(styles['title-area'], {
  variants: {
    onlyClose: {
      true: styles['title-area_only-close'],
    },
  },
});

const CloseButton = ({ onClose }: { onClose?: () => void }) => (
  <SdkDialogClose
    render={renderAsChild(
      <CrossButton
        aria-label="Close"
        data-testid="click-dialog-close"
        onClick={onClose}
      >
        <Icon
          name="cross"
          size="lg"
          aria-hidden
        />
      </CrossButton>
    )}
  />
);

const DialogContent = ({
  title,
  description,
  children,
  showClose,
  onClose,
  forceMount,
  container,
  showOverlay = true,
  reducePadding = false,
  className,
  onEscapeKeyDown,
  onPointerDownOutside,
  onInteractOutside,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Radix-only prop with no UI SDK equivalent; kept off the DOM
  onFocusOutside: _onFocusOutside,
  onOpenAutoFocus,
  onCloseAutoFocus,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Radix-only prop with no UI SDK equivalent; kept off the DOM
  asChild: _asChild,
  ...props
}: DialogContentProps) => {
  const portalContainer = useResolvedPortalContainer(container);
  const modal = useDialogModal();
  const contentRef = useRef<HTMLDivElement>(null);
  const focusProps = useDialogFocusProps(contentRef, {
    onOpenAutoFocus,
    onCloseAutoFocus,
  });
  useDialogDismissHandlers({ onEscapeKeyDown, onPointerDownOutside, onInteractOutside });

  return (
    <>
      {showOverlay && modal && <DialogBackdrop className={styles.overlay} />}
      <SdkDialogContent
        data-testid="click-dialog-contentarea"
        {...props}
        {...focusProps}
        ref={contentRef}
        container={portalContainer}
        keepMounted={forceMount}
        className={cn(contentAreaVariants({ reducePadding }), className)}
      >
        <DialogEscapeListener />
        {(title || showClose) && (
          <>
            <div className={cn(titleAreaVariants({ onlyClose: !!showClose && !title }))}>
              {title && (
                <DialogTitle
                  data-testid="click-dialog-title"
                  className={styles.title}
                >
                  {title}
                </DialogTitle>
              )}
              {showClose && <CloseButton onClose={onClose} />}
            </div>
            <Spacer size="sm" />
          </>
        )}
        {description && (
          <DialogDescription className={styles.description}>
            {description}
          </DialogDescription>
        )}
        {children}
      </SdkDialogContent>
    </>
  );
};

DialogContent.displayName = 'DialogContent';
Dialog.Content = DialogContent;
