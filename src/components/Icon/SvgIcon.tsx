import { CSSProperties, useMemo } from 'react';
import { cn, cva } from '@/lib/cva';
import { resolveAssetName } from '@/components/Assets/config';
import { ICONS_MAP } from '@/components/Icon/IconCommon';
import { IconName, IconProps } from './Icon.types';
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

/** One glyph of the icon set in its sized wrapper. `name` must be resolved. */
export const IconGlyph = ({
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
 * An icon of the icon set, with the same markup that `Icon` renders for an
 * icon name. Unlike `Icon`, it does not import the flags, logos and payment
 * images, so a component that only draws icons does not add them to the
 * bundle of an app. Use it where the name is an `IconName`; use `Icon` where a
 * prop accepts any `ImageName`.
 */
export const SvgIcon = ({ name: rawName, size, ...props }: IconProps) => {
  const name = resolveAssetName(rawName) as IconName;

  return (
    <IconGlyph
      name={name}
      size={size}
      role="img"
      aria-label={name}
      {...props}
    />
  );
};

SvgIcon.displayName = 'SvgIcon';
