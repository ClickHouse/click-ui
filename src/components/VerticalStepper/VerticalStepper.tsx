import { createContext, useContext } from 'react';
import { IconLite } from '@/components/Icon/IconLite';
import { cn, cva } from '@/lib/cva';
import styles from './VerticalStepper.module.css';
import {
  VerticalStepperProps,
  VerticalStepProps,
  StepperType,
  VerticalStepperSize,
} from './VerticalStepper.types';

type ContextProps = {
  type: StepperType;
  size: VerticalStepperSize;
};

const StepperContext = createContext<ContextProps>({
  type: 'numbered',
  size: 'md',
});

export const VerticalStepper = ({
  children,
  type = 'numbered',
  size = 'md',
  className,
  ...props
}: VerticalStepperProps) => {
  const value = {
    type,
    size,
  };
  return (
    <div
      {...props}
      className={cn(styles.stepper, className)}
    >
      <StepperContext.Provider value={value}>{children}</StepperContext.Provider>
    </div>
  );
};

const stepVariants = cva(styles.step, {
  variants: {
    type: {
      numbered: styles.step_type_numbered,
      bulleted: styles.step_type_bulleted,
    },
    status: {
      active: styles.step_status_active,
      complete: styles.step_status_complete,
      incomplete: '',
    },
    isOpen: {
      true: styles.step_open,
      false: '',
    },
    size: {
      sm: styles.step_size_sm,
      md: styles.step_size_md,
    },
  },
});

const bubbleVariants = cva(styles.step__bubble, {
  variants: {
    type: {
      numbered: styles.step__bubble_type_numbered,
      bulleted: styles.step__bubble_type_bulleted,
    },
    status: {
      active: styles.step__bubble_status_active,
      complete: styles.step__bubble_status_complete,
      incomplete: styles.step__bubble_status_incomplete,
    },
    size: {
      sm: styles.step__bubble_size_sm,
      md: styles.step__bubble_size_md,
    },
  },
});

const labelVariants = cva(styles.step__label, {
  variants: {
    type: {
      numbered: styles.step__label_type_numbered,
      bulleted: styles.step__label_type_bulleted,
    },
    status: {
      active: styles.step__label_status_active,
      complete: styles.step__label_status_complete,
      incomplete: '',
    },
    size: {
      sm: styles.step__label_size_sm,
      md: styles.step__label_size_md,
    },
  },
});

const contentVariants = cva(styles.step__content, {
  variants: {
    type: {
      numbered: styles.step__content_type_numbered,
      bulleted: styles.step__content_type_bulleted,
    },
    size: {
      sm: styles.step__content_size_sm,
      md: styles.step__content_size_md,
    },
  },
});

const VerticalStep = ({
  status = 'incomplete',
  children,
  label,
  collapsed = true,
  disabled,
  className,
  onClick,
  ...props
}: VerticalStepProps) => {
  const { type, size } = useContext(StepperContext);
  const isOpen = !collapsed || status === 'active';
  const headerContent = (
    <>
      <div className={cn(bubbleVariants({ type, status, size }))}>
        {type === 'numbered' && status === 'complete' ? (
          <IconLite
            name="check"
            size="xs"
            className={styles.step__check}
          />
        ) : null}
      </div>
      {label && <div className={cn(labelVariants({ type, status, size }))}>{label}</div>}
    </>
  );
  return (
    <div className={cn(stepVariants({ type, status, isOpen, size }))}>
      {onClick ? (
        <button
          type="button"
          disabled={status === 'incomplete' || disabled}
          onClick={onClick}
          {...props}
          className={cn(styles.step__trigger, className)}
        >
          {headerContent}
        </button>
      ) : (
        <div
          {...props}
          className={cn(styles.step__trigger, className)}
        >
          {headerContent}
        </div>
      )}
      {isOpen && <div className={cn(contentVariants({ type, size }))}>{children}</div>}
    </div>
  );
};
VerticalStep.displayName = 'VerticalStepper.Step';
VerticalStepper.Step = VerticalStep;
