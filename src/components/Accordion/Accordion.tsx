import {
  Accordion as SdkAccordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui-sdk/react/accordion';
import { KeyboardEvent } from 'react';
import { Icon } from '@/components/Icon';
import { Spacer } from '@/components/Spacer';
import { Text } from '@/components/Text';
import { cn, cva } from '@/lib/cva';
import styles from './Accordion.module.css';
import { AccordionProps } from './Accordion.types';
import { handleAccordionKeyDown } from './accordionKeyboard';

const rootVariants = cva(styles.accordion, {
  variants: {
    fillWidth: {
      true: styles['accordion_fill-width'],
      false: '',
    },
  },
  defaultVariants: {
    fillWidth: false,
  },
});

const triggerVariants = cva(styles.accordion__trigger, {
  variants: {
    size: {
      sm: styles.accordion__trigger_size_sm,
      md: styles.accordion__trigger_size_md,
      lg: styles.accordion__trigger_size_lg,
    },
    color: {
      default: styles.accordion__trigger_color_default,
      link: styles.accordion__trigger_color_link,
    },
    fillWidth: {
      true: styles['accordion__trigger_fill-width'],
      false: '',
    },
  },
  defaultVariants: {
    size: 'md',
    color: 'default',
    fillWidth: false,
  },
});

const ITEM_VALUE = 'item';

/** Click UI keeps one string value; UI SDK lists the open items in an array. */
const toOpenItems = (value: string | undefined) =>
  value === undefined ? undefined : value ? [value] : [];

const Accordion = ({
  title,
  size = 'md',
  color = 'default',
  icon,
  iconSize,
  gap,
  children,
  fillWidth = false,
  className,
  value,
  defaultValue,
  onValueChange,
  orientation = 'vertical',
  onKeyDown,
  ...delegated
}: AccordionProps) => (
  <SdkAccordion
    data-orientation={orientation}
    {...delegated}
    onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      handleAccordionKeyDown(event, { orientation, dir: delegated.dir });
    }}
    value={toOpenItems(value)}
    defaultValue={toOpenItems(defaultValue)}
    onValueChange={(openItems: string[]) => onValueChange?.(openItems[0] ?? '')}
    className={cn(rootVariants({ fillWidth }), className)}
  >
    <AccordionItem value={ITEM_VALUE}>
      <AccordionTrigger className={triggerVariants({ size, color, fillWidth })}>
        <div className={styles['accordion__icons-wrapper']}>
          <div className={styles['accordion__icon-wrapper']}>
            <Icon
              name="chevron-right"
              size={iconSize || size}
              aria-hidden="true"
            />
          </div>
          {icon ? (
            <Icon
              name={icon}
              size={iconSize || size}
            />
          ) : null}
        </div>
        <Text
          component="div"
          size={size}
          fillWidth={fillWidth}
        >
          {title}
        </Text>
      </AccordionTrigger>
      <AccordionPanel>
        <Spacer size={gap} />
        {children}
      </AccordionPanel>
    </AccordionItem>
  </SdkAccordion>
);

const SidebarAccordion = ({ className, ...props }: AccordionProps) => (
  <Accordion
    className={cn(styles.accordion_sidebar, className)}
    {...props}
  />
);

export { Accordion, SidebarAccordion };
