import { CSSProperties, forwardRef, isValidElement, ReactNode, useState } from 'react';
import {
  Tabs as SdkTabs,
  TabsList as SdkTabsList,
  TabsPanel as SdkTabsPanel,
  TabsTab as SdkTabsTab,
} from '@ui-sdk/react/tabs';
import { cn, cva } from '@/lib/cva';
import {
  FullWidthTabsTriggerProps,
  TabsContentProps,
  TabsProps,
  TabsTriggerProps,
  TabsTriggersListProps,
} from './Tabs.types';
import styles from './Tabs.module.css';

const fullWidthTriggerVariants = cva(
  cn(styles.tabs__trigger, styles['full-width-tabs__trigger']),
  {
    variants: {
      width: {
        fixed: styles['full-width-tabs__trigger_width_fixed'],
        stretched: styles['full-width-tabs__trigger_width_stretched'],
      },
    },
    defaultVariants: {
      width: 'stretched',
    },
  }
);

/** Maps the `asChild` API onto the UI SDK `render` prop. */
const getSlotProps = (asChild: boolean | undefined, children: ReactNode) =>
  asChild && isValidElement(children) ? { render: children } : { children };

const Trigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, asChild, children, ...props }, ref) => (
    <SdkTabsTab
      ref={ref}
      {...props}
      {...getSlotProps(asChild, children)}
      className={cn(styles.tabs__trigger, className)}
    />
  )
);
Trigger.displayName = 'Tabs.Trigger';

const Content = forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, asChild, children, forceMount, ...props }, ref) => (
    <SdkTabsPanel
      ref={ref}
      keepMounted={forceMount}
      {...props}
      {...getSlotProps(asChild, children)}
      className={cn(styles.tabs__content, className)}
    />
  )
);
Content.displayName = 'Tabs.Content';

const TriggersList = forwardRef<HTMLDivElement, TabsTriggersListProps>(
  ({ className, asChild, children, ...props }, ref) => (
    <SdkTabsList
      ref={ref}
      {...props}
      {...getSlotProps(asChild, children)}
      className={cn(styles['tabs__triggers-list'], className)}
    />
  )
);
TriggersList.displayName = 'Tabs.TriggersList';

const Tabs = ({
  value,
  defaultValue,
  children,
  ariaLabel,
  onValueChange,
  activationMode,
  asChild,
  ...delegated
}: TabsProps) => {
  // An uncontrolled UI SDK Tabs always selects its first tab. Holding the value
  // here keeps every tab unselected until one is chosen or `defaultValue` is set.
  const [uncontrolledValue, setUncontrolledValue] = useState<string | null>(
    defaultValue ?? null
  );

  return (
    <SdkTabs
      aria-label={ariaLabel}
      value={value ?? uncontrolledValue}
      onValueChange={(nextValue: string | null) => {
        // UI SDK reports `null` when nothing is selected; the Click UI callback takes a string.
        if (nextValue === null) {
          return;
        }
        setUncontrolledValue(nextValue);
        onValueChange?.(nextValue);
      }}
      activation={activationMode}
      {...delegated}
      {...getSlotProps(asChild, children)}
    />
  );
};

Tabs.TriggersList = TriggersList;
Tabs.Trigger = Trigger;
Tabs.Content = Content;

const FullWidthTabs = ({ className, ...props }: TabsProps) => (
  <Tabs
    {...props}
    className={cn(styles['full-width-tabs'], className)}
  />
);

const FullWidthTabsTrigger = forwardRef<HTMLButtonElement, FullWidthTabsTriggerProps>(
  ({ className, width, style, asChild, children, ...props }, ref) => (
    <SdkTabsTab
      ref={ref}
      {...props}
      {...getSlotProps(asChild, children)}
      style={
        width
          ? ({ ...style, '--full-width-tabs-trigger-width': width } as CSSProperties)
          : style
      }
      className={cn(
        fullWidthTriggerVariants({ width: width ? 'fixed' : 'stretched' }),
        className
      )}
    />
  )
);
FullWidthTabsTrigger.displayName = 'FullWidthTabs.Trigger';

FullWidthTabs.Trigger = FullWidthTabsTrigger;
FullWidthTabs.TriggersList = TriggersList;
FullWidthTabs.Content = Content;

export { Tabs, FullWidthTabs };
