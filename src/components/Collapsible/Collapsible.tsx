import {
  createContext,
  useState,
  HTMLAttributes,
  useContext,
  useEffect,
  useId,
  forwardRef,
} from 'react';

import { cn, cva } from '@/lib/cva';
import { Icon, type ImageName } from '@/components/Icon';
import type { HorizontalDirection } from '@/types';
import { EmptyButton } from '@/components/EmptyButton';

import { IconWrapper } from './IconWrapper';
import { CollapsibleProps } from './Collapsible.types';
import styles from './Collapsible.module.css';

type ContextProps = {
  open: boolean;
  onOpenChange: () => void;
  /** Id of the mounted `Collapsible.Content`; the trigger's `aria-controls`. */
  contentId?: string;
  setContentId: (id: string | undefined) => void;
};

const NavContext = createContext<ContextProps>({
  open: false,
  onOpenChange: () => null,
  setContentId: () => null,
});

export const Collapsible = ({
  open: openProp,
  onOpenChange: onOpenChangeProp,
  children,
  className,
  ...props
}: CollapsibleProps) => {
  const [open, setOpen] = useState(openProp ?? false);
  const [contentId, setContentId] = useState<string>();
  const onOpenChange = () => {
    setOpen(open => {
      if (typeof onOpenChangeProp === 'function') {
        onOpenChangeProp(!open);
      }
      return !open;
    });
  };

  useEffect(() => {
    setOpen(open => openProp ?? open);
  }, [openProp]);

  const value = {
    open: openProp ?? open,
    onOpenChange,
    contentId,
    setContentId,
  };
  return (
    <div
      {...props}
      className={cn(styles.collapsible, className)}
    >
      <NavContext.Provider value={value}>{children}</NavContext.Provider>
    </div>
  );
};

const headerVariants = cva(styles.collapsible__header, {
  variants: {
    indicatorDir: {
      start: styles['collapsible__header_indicator-dir_start'],
      end: styles['collapsible__header_indicator-dir_end'],
    },
  },
  defaultVariants: {
    indicatorDir: 'start',
  },
});

interface CollapsipleHeaderProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ImageName;
  iconDir?: HorizontalDirection;
  indicatorDir?: HorizontalDirection;
  wrapInTrigger?: boolean;
}

const CollapsipleHeader = forwardRef<HTMLDivElement, CollapsipleHeaderProps>(
  (
    {
      indicatorDir = 'start',
      icon,
      iconDir,
      children,
      wrapInTrigger,
      onClick: onClickProp,
      className,
      ...props
    }: CollapsipleHeaderProps,
    ref
  ) => {
    const { onOpenChange } = useContext(NavContext);
    const labelId = useId();
    // The header's own trigger is an icon-only button; name it from the label.
    const trigger = children ? (
      <Collapsible.Trigger aria-labelledby={labelId} />
    ) : (
      <Collapsible.Trigger />
    );
    return (
      // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- pointer-only convenience: the header cannot be a <button> because it contains the Collapsible.Trigger <button>, which is the keyboard and assistive-technology control for the same toggle
      <div
        ref={ref}
        onClick={e => {
          if (wrapInTrigger && typeof onOpenChange === 'function') {
            onOpenChange();
          }
          if (typeof onClickProp === 'function') {
            onClickProp(e);
          }
        }}
        data-collapsible-header
        {...props}
        className={cn(headerVariants({ indicatorDir }), className)}
      >
        {indicatorDir === 'start' && trigger}
        {children && (
          <IconWrapper
            id={labelId}
            icon={icon}
            iconDir={iconDir}
          >
            {children}
          </IconWrapper>
        )}
        {indicatorDir === 'end' && trigger}
      </div>
    );
  }
);

CollapsipleHeader.displayName = 'CollapsibleHeader';
Collapsible.Header = CollapsipleHeader;

interface CollapsipleTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  icon?: ImageName;
  iconDir?: HorizontalDirection;
  indicatorDir?: HorizontalDirection;
}

const CollapsipleTrigger = ({
  onClick: onClickProp,
  children,
  indicatorDir = 'start',
  icon,
  iconDir = 'start',
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: CollapsipleTriggerProps) => {
  const { open, onOpenChange, contentId } = useContext(NavContext);
  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (onClickProp) {
      onClickProp(e);
    }
    onOpenChange();
  };

  return (
    <EmptyButton
      onClick={onClick}
      aria-expanded={open}
      aria-controls={contentId}
      // The name comes from the trigger's content. A trigger that is only the
      // chevron has none, so it falls back to a generic name.
      aria-label={ariaLabel ?? (children || ariaLabelledBy ? undefined : 'Toggle')}
      aria-labelledby={ariaLabelledBy}
      {...props}
      className={cn(styles.collapsible__trigger, className)}
    >
      {indicatorDir === 'start' && (
        <Icon
          data-trigger-icon
          name="chevron-right"
          data-open={open.toString()}
          size="sm"
        />
      )}
      {children && (
        <IconWrapper
          icon={icon}
          iconDir={iconDir}
        >
          {children}
        </IconWrapper>
      )}
      {indicatorDir === 'end' && (
        <Icon
          data-trigger-icon
          name="chevron-right"
          data-open={open.toString()}
          size="sm"
        />
      )}
    </EmptyButton>
  );
};

CollapsipleTrigger.displayName = 'CollapsibleTrigger';
Collapsible.Trigger = CollapsipleTrigger;

const contentVariants = cva(styles.collapsible__content, {
  variants: {
    indicatorDir: {
      start: styles['collapsible__content_indicator-dir_start'],
      end: styles['collapsible__content_indicator-dir_end'],
    },
  },
});

const CollapsipleContent = ({
  indicatorDir,
  className,
  id: idProp,
  ...props
}: HTMLAttributes<HTMLDivElement> & { indicatorDir?: HorizontalDirection }) => {
  const { open, setContentId } = useContext(NavContext);
  const defaultId = useId();
  const id = idProp ?? defaultId;

  // Registered only while mounted, so `aria-controls` never points at a node
  // that is not in the document.
  useEffect(() => {
    if (!open) {
      return;
    }
    setContentId(id);
    return () => setContentId(undefined);
  }, [id, open, setContentId]);

  if (!open) {
    return;
  }
  return (
    <div
      {...props}
      id={id}
      className={cn(contentVariants({ indicatorDir }), className)}
    />
  );
};

CollapsipleContent.displayName = 'CollapsibleContent';
Collapsible.Content = CollapsipleContent;
