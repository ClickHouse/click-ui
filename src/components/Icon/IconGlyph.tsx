import { CSSProperties, useMemo } from 'react';
import { cn, cva } from '@/lib/cva';
import { ICONS_MAP } from '@/components/Icon/IconCommon';
import { IconProps } from './Icon.types';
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
