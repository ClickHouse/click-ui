import {
  CSSProperties,
  isValidElement,
  ReactNode,
  useMemo,
  useRef,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import { useTheme } from '@/theme/ThemeContext';
import {
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/react/dialog';
import { Dialog } from '@/components/Dialog';
import {
  DialogEscapeListener,
  renderAsChild,
  useDialogDismissHandlers,
  useDialogFocusProps,
  useDialogModal,
} from '@/components/Dialog/dialogCompat';
import { Button } from '@/components/Button';
import type { ButtonProps } from '@/components/Button';
import { CodeBlock } from '@/components/CodeBlock';
import { Container } from '@/components/Container';
import type { ContainerProps } from '@/components/Container';
import { Icon } from '@/components/Icon';
import { Separator } from '@/components/Separator';
import { Spacer } from '@/components/Spacer';
import { CrossButton } from '@/components/CrossButton';
import { useResolvedPortalContainer } from '@/providers/PortalContext';
import { cn, cva } from '@/lib/cva';
import styles from './Flyout.module.css';
import type {
  FlyoutProps,
  FlyoutTriggerProps,
  FlyoutContentProps,
  FlyoutHeaderProps,
  FlyoutFooterProps,
  FlyoutType,
} from './Flyout.types';

export const Flyout = ({ modal = false, ...props }: FlyoutProps) => {
  return (
    <Dialog
      modal={modal}
      {...props}
    />
  );
};

const TRIGGER_OMITTED_PROPS = ['role', 'tabIndex'] as const;

const subscribeToNothing = () => () => undefined;

const Trigger = ({ children, ...props }: FlyoutTriggerProps) => {
  return (
    <DialogTrigger
      // The trigger stays a plain wrapper, as it was with Radix: the control
      // inside it is the focusable element, so it gets no role or tab stop.
      render={renderAsChild(<div {...props}>{children}</div>, TRIGGER_OMITTED_PROPS)}
    />
  );
};
Trigger.displayName = 'Flyout.Trigger';
Flyout.Trigger = Trigger;

const contentVariants = cva(styles.content, {
  variants: {
    type: {
      default: styles.content_type_default,
      inline: styles.content_type_inline,
    },
    strategy: {
      relative: styles.content_strategy_relative,
      absolute: styles.content_strategy_absolute,
      fixed: styles.content_strategy_fixed,
    },
    align: {
      start: styles.content_align_start,
      end: styles.content_align_end,
    },
    hasShadow: {
      true: '',
      false: styles['content_no-shadow'],
    },
  },
  defaultVariants: {
    type: 'default',
    align: 'end',
    hasShadow: true,
  },
});

const Content = ({
  showOverlay = false,
  children,
  container,
  strategy = 'relative',
  size = 'default',
  type = 'default',
  closeOnInteractOutside = false,
  width,
  align = 'end',
  hasShadow = true,
  onInteractOutside,
  onEscapeKeyDown,
  onPointerDownOutside,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Radix-only prop with no UI SDK equivalent; kept off the DOM
  onFocusOutside: _onFocusOutside,
  onOpenAutoFocus,
  onCloseAutoFocus,
  className,
  style,
  ...props
}: FlyoutContentProps) => {
  const portalContainer = useResolvedPortalContainer(container);
  const theme = useTheme();
  const modal = useDialogModal();
  const contentRef = useRef<HTMLDivElement>(null);
  const focusProps = useDialogFocusProps(contentRef, {
    onOpenAutoFocus,
    onCloseAutoFocus,
  });
  useDialogDismissHandlers({
    closeOnOutsidePress: closeOnInteractOutside,
    onEscapeKeyDown,
    onPointerDownOutside,
    onInteractOutside,
  });
  // False on the server and while hydrating, when there is no portal target.
  const isClient = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false
  );

  const mergedStyle = useMemo(() => {
    // Resolve the default width from the typed theme so an invalid `size`
    // fails at compile time, rather than silently emitting a non-existent
    // CSS variable. A non-empty `width` prop always wins; `||` (matching the
    // pre-migration styled version) also falls back on an empty-string width.
    const resolvedWidth = width || theme.click.flyout.size[size].width;

    return {
      '--flyout-width': resolvedWidth,
      ...style,
    } as CSSProperties;
  }, [width, size, style, theme]);

  if (!isClient) {
    return null;
  }

  // The flyout is a panel laid out inside its container (`strategy`), so it
  // renders `inline` instead of in the top layer, and is portalled by hand.
  return createPortal(
    <>
      {showOverlay && modal && <DialogBackdrop className="DialogOverlay" />}
      <DialogContent
        {...props}
        {...focusProps}
        ref={contentRef}
        inline
        style={mergedStyle}
        className={cn(contentVariants({ type, strategy, align, hasShadow }), className)}
      >
        <DialogEscapeListener />
        {children}
      </DialogContent>
    </>,
    portalContainer ?? document.body
  );
};
Content.displayName = 'Flyout.Content';
Flyout.Content = Content;

const elementVariants = cva(styles.element, {
  variants: {
    type: {
      default: styles.element_type_default,
      inline: styles.element_type_inline,
    },
  },
  defaultVariants: {
    type: 'default',
  },
});

interface ElementProps extends Omit<
  ContainerProps,
  'component' | 'padding' | 'gap' | 'orientation'
> {
  type?: FlyoutType;
  className?: string;
}

const Element = ({ type, className, ...props }: ElementProps) => (
  <Container
    orientation="vertical"
    padding="none"
    gap="none"
    {...props}
    className={cn(elementVariants({ type }), className)}
  />
);

Element.displayName = 'Flyout.Element';
Flyout.Element = Element;

const headerVariants = cva(styles.header, {
  variants: {
    type: {
      default: styles.header_type_default,
      inline: styles.header_type_inline,
    },
  },
  defaultVariants: {
    type: 'default',
  },
});

const titleVariants = cva(styles.title, {
  variants: {
    type: {
      default: styles.title_type_default,
      inline: styles.title_type_inline,
    },
  },
  defaultVariants: {
    type: 'default',
  },
});

const descriptionVariants = cva(styles.description, {
  variants: {
    type: {
      default: styles.description_type_default,
      inline: styles.description_type_inline,
    },
  },
  defaultVariants: {
    type: 'default',
  },
});

const HeaderClose = ({ type }: { type?: FlyoutType }) => (
  <DialogClose
    render={renderAsChild(
      <CrossButton
        aria-label="Close"
        data-testid="flyout-header-close-btn"
      >
        <Icon
          name="cross"
          size={type === 'inline' ? 'md' : 'lg'}
          aria-hidden
        />
      </CrossButton>
    )}
  />
);

const Header = ({
  title,
  description,
  type,
  children,
  showClose = true,
  showSeparator = true,
  className,
  ...props
}: FlyoutHeaderProps) => {
  if (children) {
    return (
      <div className={styles.container}>
        <Container
          justifyContent="space-between"
          alignItems="start"
          padding="none"
          gap="none"
          fillWidth={false}
          isResponsive={false}
          {...props}
          className={cn(headerVariants({ type }), className)}
        >
          <Container
            padding="none"
            gap="none"
            orientation="vertical"
            grow="1"
          >
            {children}
          </Container>
          {showClose && <HeaderClose type={type} />}
        </Container>
        {showSeparator && (
          <Separator
            data-testid="flyout-header-separator"
            size="lg"
          />
        )}
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Container
        justifyContent="space-between"
        alignItems="start"
        fillWidth={false}
        isResponsive={false}
        {...props}
        className={cn(headerVariants({ type }), className)}
      >
        <Container
          padding="none"
          gap="none"
          orientation="vertical"
          grow="1"
        >
          <DialogTitle className={cn(titleVariants({ type }))}>{title}</DialogTitle>
          {description && (
            <DialogDescription className={cn(descriptionVariants({ type }))}>
              {description}
            </DialogDescription>
          )}
        </Container>
        {showClose && <HeaderClose type={type} />}
      </Container>
      {showSeparator && (
        <Separator
          data-testid="flyout-header-separator"
          size="lg"
        />
      )}
    </div>
  );
};
Header.displayName = 'Flyout.Header';
Flyout.Header = Header;

type FlyoutAlign = 'default' | 'top';

const bodyVariants = cva(styles.body, {
  variants: {
    align: {
      default: styles.body_align_default,
      top: styles.body_align_top,
    },
  },
  defaultVariants: {
    align: 'default',
  },
});

interface BodyProps extends ContainerProps {
  align?: FlyoutAlign;
  className?: string;
}

const Body = ({ align, className, ...props }: BodyProps) => (
  <Container
    overflow="auto"
    orientation="vertical"
    grow="1"
    {...props}
    className={cn(bodyVariants({ align }), className)}
  />
);

Body.displayName = 'Flyout.Body';
Flyout.Body = Body;

const footerVariants = cva(styles.footer, {
  variants: {
    type: {
      default: styles.footer_type_default,
      inline: styles.footer_type_inline,
    },
  },
  defaultVariants: {
    type: 'default',
  },
});

interface FlyoutButtonProps extends Omit<ButtonProps, 'children'> {
  children?: never;
}

const FlyoutClose = ({
  children,
  ...props
}: FlyoutButtonProps | { children?: ReactNode }) => {
  return (
    <DialogClose
      render={renderAsChild(
        isValidElement<Record<string, unknown>>(children) ? (
          children
        ) : (
          <Button
            type="secondary"
            {...props}
          />
        )
      )}
    />
  );
};
FlyoutClose.displayName = 'Flyout.Close';
Flyout.Close = FlyoutClose;

const Footer = ({ type, className, ...props }: FlyoutFooterProps) => {
  return (
    <Container
      gap="none"
      orientation="vertical"
      alignItems="end"
      className={styles['footer-container']}
    >
      <Separator size="xs" />
      <Container
        justifyContent="end"
        gap="none"
        padding="none"
        isResponsive={false}
        wrap="wrap"
        {...props}
        className={cn(footerVariants({ type }), className)}
      />
    </Container>
  );
};
Footer.displayName = 'Flyout.Footer';
Flyout.Footer = Footer;

interface FlyoutCodeBlockProps extends ContainerProps {
  language?: string;
  statement: string;
  showLineNumbers?: boolean;
  showWrapButton?: boolean;
  wrapLines?: boolean;
  onCopy?: (value: string) => void | Promise<void>;
  onCopyError?: (error: string) => void | Promise<void>;
}
const FlyoutCodeBlock = ({
  statement,
  language,
  wrapLines,
  showLineNumbers,
  showWrapButton,
  onCopy,
  onCopyError,
  className,
  ...props
}: FlyoutCodeBlockProps & ElementProps) => {
  return (
    <Element
      fillHeight
      {...props}
    >
      <CodeBlock
        className={cn(styles['code-block'], className)}
        wrapLines={wrapLines}
        language={language}
        showLineNumbers={showLineNumbers}
        showWrapButton={showWrapButton}
        onCopy={onCopy}
        onCopyError={onCopyError}
      >
        {statement}
      </CodeBlock>
      <Spacer size="xs" />
    </Element>
  );
};

Flyout.CodeBlock = FlyoutCodeBlock;
