import { Container } from '@/components/Container';
import { Dialog } from '@/components/Dialog';
import { Separator } from '@/components/Separator';
import { Text } from '@/components/Text';
import { ReactElement } from 'react';
import { cn } from '@/lib/cva';
import styles from './ConfirmationDialog.module.css';
import { ConfirmationDialogProps } from './ConfirmationDialog.types';

const PRIMARY_ACTION_TEST_ID = 'confirm-action-button';
const SECONDARY_ACTION_TEST_ID = 'cancel-action-button';
const selectorFor = (testId: string) => `[data-testid="${testId}"]`;

export const ConfirmationDialog = ({
  children,
  className,
  disabled,
  loading,
  message,
  onCancel,
  onConfirm,
  open,
  primaryActionLabel = 'Confirm',
  primaryActionType = 'primary',
  secondaryActionLabel = 'Cancel',
  showClose,
  title,
  ...props
}: ConfirmationDialogProps): ReactElement => {
  if (children && message) {
    throw new Error("You can't pass children and message props at the same time");
  }

  const primaryDisabled = !!disabled || !!loading;

  return (
    <Dialog
      open={open}
      onOpenChange={(open: boolean) => {
        if (!open && onCancel) {
          onCancel();
        }
      }}
    >
      <Dialog.Content
        title={title}
        showClose={showClose}
        // UI SDK moves focus in after mount; keep it on the primary action, or
        // on the secondary one while the primary cannot take focus.
        initialFocus={selectorFor(
          primaryDisabled ? SECONDARY_ACTION_TEST_ID : PRIMARY_ACTION_TEST_ID
        )}
        {...props}
        className={cn(styles.content, className)}
      >
        <Container
          overflow="auto"
          grow="1"
          orientation="vertical"
        >
          {children ? children : <Text>{message}</Text>}
        </Container>
        <Separator size="xl" />
        <div className={styles.actions}>
          <Dialog.Close
            label={secondaryActionLabel}
            data-testid={SECONDARY_ACTION_TEST_ID}
          />
          <Dialog.Close
            loading={!!loading}
            disabled={primaryDisabled}
            type={primaryActionType}
            label={primaryActionLabel}
            // eslint-disable-next-line jsx-a11y/no-autofocus -- a dialog must move focus inside on open (APG dialog pattern); this picks the primary action
            autoFocus={open}
            onClick={() => {
              if (onConfirm) {
                onConfirm();
              }
            }}
            data-testid={PRIMARY_ACTION_TEST_ID}
          />
        </div>
      </Dialog.Content>
    </Dialog>
  );
};
