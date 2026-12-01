import { polymorphicForwardRef } from '@/lib/polymorphicForwardRef';
import { ComponentPropsWithRef, ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn, cva } from '@/lib/cva';
import Popover_Arrow from '@/components/Assets/Icons/Popover-Arrow';
import styles from './GenericMenu.module.css';

/**
 * Arrow of a UI SDK popup. Render it as a direct child of the content part:
 * it reads the part's `data-side` and `--arrow-offset`.
 */
const PopupArrow = ({ className, ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span
    aria-hidden="true"
    {...props}
    className={cn(styles['popup-arrow'], className)}
  >
    <Popover_Arrow className={styles.arrow} />
  </span>
);
PopupArrow.displayName = 'PopupArrow';

type PanelChildren = ReactNode | ((state: never) => ReactNode);

/** Adds the arrow to a panel's children, which a UI SDK part may pass as a function of its state. */
const withArrow = (children: PanelChildren, wrap: (content: ReactNode) => ReactNode) => {
  const compose = (content: ReactNode) => (
    <>
      <PopupArrow />
      {wrap(content)}
    </>
  );
  return typeof children === 'function'
    ? (state: never) => compose(children(state))
    : compose(children);
};

const panelVariants = cva(styles['generic-menu-panel'], {
  variants: {
    type: {
      popover: styles['generic-menu-panel_type_popover'],
      'dropdown-menu': styles['generic-menu-panel_type_dropdown-menu'],
      'context-menu': styles['generic-menu-panel_type_context-menu'],
    },
    showArrow: {
      true: styles['generic-menu-panel_show-arrow'],
      false: '',
    },
  },
  defaultVariants: {
    showArrow: false,
  },
});

type GenericMenuPanelOwnProps = {
  type: 'popover' | 'dropdown-menu' | 'context-menu';
  showArrow?: boolean;
};

type GenericMenuPanelComponent = <T extends ElementType = 'div'>(
  props: Omit<ComponentPropsWithRef<T>, keyof GenericMenuPanelOwnProps | 'as'> &
    GenericMenuPanelOwnProps & { as?: T }
) => ReactNode;

const GenericMenuPanelRender = <T extends ElementType = 'div'>(
  {
    as,
    type,
    showArrow,
    className,
    children,
    ...props
  }: Omit<ComponentPropsWithRef<T>, keyof GenericMenuPanelOwnProps | 'as'> &
    GenericMenuPanelOwnProps & { as?: T },
  ref: ComponentPropsWithRef<T>['ref']
) => {
  const Component: ElementType = as ?? 'div';
  // The arrow sits outside the panel, so the panel cannot clip. A menu keeps
  // its scrolling and rounded corners on an inner element instead.
  const wrap = (content: ReactNode) =>
    type === 'popover' ? (
      content
    ) : (
      <div className={styles['generic-menu-panel__body']}>{content}</div>
    );
  return (
    <Component
      ref={ref}
      {...props}
      className={cn(panelVariants({ type, showArrow }), className)}
    >
      {showArrow ? withArrow(children as PanelChildren, wrap) : children}
    </Component>
  );
};

export const GenericMenuPanel: GenericMenuPanelComponent =
  polymorphicForwardRef(GenericMenuPanelRender);

const popoverPanelVariants = cva(styles['generic-popover-menu-panel'], {
  variants: {
    type: {
      popover: styles['generic-popover-menu-panel_type_popover'],
      'hover-card': styles['generic-popover-menu-panel_type_hover-card'],
    },
    showArrow: {
      true: styles['generic-popover-menu-panel_show-arrow'],
      false: '',
    },
  },
  defaultVariants: {
    showArrow: false,
  },
});

type GenericPopoverMenuPanelOwnProps = {
  type: 'popover' | 'hover-card';
  showArrow?: boolean;
};

type GenericPopoverMenuPanelComponent = <T extends ElementType = 'div'>(
  props: Omit<ComponentPropsWithRef<T>, keyof GenericPopoverMenuPanelOwnProps | 'as'> &
    GenericPopoverMenuPanelOwnProps & { as?: T }
) => ReactNode;

const GenericPopoverMenuPanelRender = <T extends ElementType = 'div'>(
  {
    as,
    type,
    showArrow,
    className,
    children,
    ...props
  }: Omit<ComponentPropsWithRef<T>, keyof GenericPopoverMenuPanelOwnProps | 'as'> &
    GenericPopoverMenuPanelOwnProps & { as?: T },
  ref: ComponentPropsWithRef<T>['ref']
) => {
  const Component: ElementType = as ?? 'div';
  return (
    <Component
      ref={ref}
      {...props}
      className={cn(popoverPanelVariants({ type, showArrow }), className)}
    >
      {showArrow ? withArrow(children as PanelChildren, content => content) : children}
    </Component>
  );
};

export const GenericPopoverMenuPanel: GenericPopoverMenuPanelComponent =
  polymorphicForwardRef(GenericPopoverMenuPanelRender);

type ArrowComponent = <T extends ElementType = 'svg'>(
  props: Omit<ComponentPropsWithRef<T>, 'as'> & { as?: T }
) => ReactNode;

const ArrowRender = <T extends ElementType = 'svg'>(
  { as, className, ...props }: Omit<ComponentPropsWithRef<T>, 'as'> & { as?: T },
  ref: ComponentPropsWithRef<T>['ref']
) => {
  const Component = as ?? 'svg';
  return (
    <Component
      ref={ref}
      {...props}
      className={cn(styles.arrow, className)}
    />
  );
};

export const Arrow: ArrowComponent = polymorphicForwardRef(ArrowRender);

const itemVariants = cva(styles['generic-menu-item'], {
  variants: {
    type: {
      default: styles['generic-menu-item_type_default'],
      danger: styles['generic-menu-item_type_danger'],
    },
  },
  defaultVariants: {
    type: 'default',
  },
});

type GenericMenuItemOwnProps = {
  type?: 'default' | 'danger';
};

type GenericMenuItemComponent = <T extends ElementType = 'div'>(
  props: Omit<ComponentPropsWithRef<T>, keyof GenericMenuItemOwnProps | 'as'> &
    GenericMenuItemOwnProps & { as?: T }
) => ReactNode;

const GenericMenuItemRender = <T extends ElementType = 'div'>(
  {
    as,
    type = 'default',
    className,
    ...props
  }: Omit<ComponentPropsWithRef<T>, keyof GenericMenuItemOwnProps | 'as'> &
    GenericMenuItemOwnProps & { as?: T },
  ref: ComponentPropsWithRef<T>['ref']
) => {
  const Component = as ?? 'div';
  return (
    <Component
      ref={ref}
      {...props}
      className={cn(itemVariants({ type }), className)}
    />
  );
};

export const GenericMenuItem: GenericMenuItemComponent =
  polymorphicForwardRef(GenericMenuItemRender);
