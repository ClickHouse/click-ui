import { CSSProperties, SVGAttributes, useMemo } from 'react';
import { cn, cva } from '@/lib/cva';
import { IconName, IconProps, ImageName, ImageType } from './Icon.types';
import { ICONS_MAP } from '@/components/Icon/IconCommon';
import { resolveAssetName } from '@/components/Assets/config';
import { Flag } from '@/components/Assets/Flags/system/Flag';
import FlagsLight from '@/components/Assets/Flags/system/FlagsLight';
import { FlagName } from '@/components/Assets/Flags/system/types';
import { Logo } from '@/components/Assets/Logos/system/Logo';
import LogosLight from '@/components/Assets/Logos/system/LogosLight';
import { LogoName } from '@/components/Assets/Logos/system/types';
import { Payment } from '@/components/Assets/Payments/system/Payment';
import { PaymentName } from '@/components/Assets/Payments/system/types';
import PaymentsLight from '@/components/Assets/Payments/system/PaymentsLight';
import styles from './Icon.module.css';

const svgWrapperVariants = cva(styles['svg-wrapper'], {
  variants: {
    size: {
      xs: styles['svg-wrapper_size_xs'],
      sm: styles['svg-wrapper_size_sm'],
      md: styles['svg-wrapper_size_md'],
      lg: styles['svg-wrapper_size_lg'],
      xl: styles['svg-wrapper_size_xl'],
      xxl: styles['svg-wrapper_size_xxl'],
    },
    state: {
      default: '',
      success: styles['svg-wrapper_state_success'],
      warning: styles['svg-wrapper_state_warning'],
      danger: styles['svg-wrapper_state_danger'],
      info: styles['svg-wrapper_state_info'],
    },
  },
  defaultVariants: {
    size: 'md',
    state: 'default',
  },
});

const SVGIcon = ({
  name,
  color,
  width,
  height,
  state,
  className,
  size,
  ...props
}: IconProps) => {
  const Component = ICONS_MAP[name];

  const wrapperStyle = useMemo(
    () =>
      ({
        ...(color !== undefined ? { '--svg-icon-color': color } : {}),
        ...(width !== undefined ? { '--svg-width': String(width) } : {}),
        ...(height !== undefined ? { '--svg-height': String(height) } : {}),
      }) as CSSProperties,
    [color, width, height]
  );

  if (!Component) {
    return null;
  }

  return (
    <span
      className={cn(svgWrapperVariants({ size, state }), className)}
      style={wrapperStyle}
    >
      <Component {...props} />
    </span>
  );
};

/**
 * An icon is decorative unless the consumer names it. With no `aria-label`,
 * `aria-labelledby` or `title` it is hidden from assistive technology
 * (`aria-hidden="true"`, no role); with one it is exposed as `role="img"`
 * carrying that name. An explicit `aria-hidden` or `role` is always honored.
 * The keys are always present so they also replace the name-based defaults of
 * the Flag, Logo and Payment components this dispatches to.
 */
const getAccessibilityProps = (props: SVGAttributes<SVGElement> & { title?: string }) => {
  const {
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    'aria-hidden': ariaHidden,
    role,
    title,
  } = props;
  const isHidden = ariaHidden === true || ariaHidden === 'true';
  const hasName = Boolean(ariaLabel || ariaLabelledBy || title);

  if (isHidden || !hasName) {
    return {
      role,
      'aria-label': undefined,
      'aria-labelledby': undefined,
      'aria-hidden': ariaHidden ?? true,
    };
  }

  return {
    role: role ?? 'img',
    // The `title` attribute alone does not reliably name an <svg>.
    'aria-label': ariaLabel ?? (ariaLabelledBy ? undefined : title),
    'aria-labelledby': ariaLabelledBy,
    'aria-hidden': ariaHidden,
  };
};

const SvgImage = ({ name: rawName, size, theme, ...rest }: ImageType) => {
  // Resolve aliases and deprecated names once, before dispatching to the
  // per-asset components - they each resolve too, but only ever see the raw
  // name via the kebab-case key checks below.
  const name = resolveAssetName(rawName) as ImageName;
  const props = { ...rest, ...getAccessibilityProps(rest) };

  if (Object.keys(FlagsLight).includes(name)) {
    return (
      <Flag
        name={name as FlagName}
        size={size}
        {...props}
      />
    );
  }
  if (Object.keys(LogosLight).includes(name)) {
    return (
      <Logo
        name={name as LogoName}
        theme={theme}
        size={size}
        {...props}
      />
    );
  }
  if (Object.keys(PaymentsLight).includes(name)) {
    return (
      <Payment
        name={name as PaymentName}
        size={size}
        {...props}
      />
    );
  }
  return (
    <SVGIcon
      name={name as IconName}
      size={size}
      {...props}
    />
  );
};

SvgImage.displayName = 'Icon';

export { SvgImage as Icon };
