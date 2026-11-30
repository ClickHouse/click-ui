import { Switch as SdkSwitch, SwitchThumb } from '@ui-sdk/react/switch';
import { useId } from 'react';
import { FormRoot } from '@/components/FormContainer';
import { GenericLabel } from '@/components/GenericLabel';
import { cn } from '@/lib/cva';
import styles from './Switch.module.css';
import { SwitchProps } from './Switch.types';

export const Switch = ({
  checked,
  disabled,
  orientation,
  dir,
  label,
  id,
  className,
  ...props
}: SwitchProps) => {
  const defaultId = useId();
  return (
    <FormRoot
      $orientation={orientation}
      $dir={dir}
      className={styles.wrapper}
    >
      <SdkSwitch
        id={id ?? defaultId}
        disabled={disabled}
        checked={checked}
        {...props}
        className={cn(styles.switch, className)}
      >
        <SwitchThumb className={styles.switch__thumb} />
      </SdkSwitch>
      {label && (
        <GenericLabel
          htmlFor={id ?? defaultId}
          disabled={disabled}
        >
          {label}
        </GenericLabel>
      )}
    </FormRoot>
  );
};
Switch.displayName = 'Switch';
