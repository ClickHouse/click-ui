import { forwardRef } from 'react';
import type { IconName } from '@/components/Icon';
import { SvgIcon } from '@/components/Icon/SvgIcon';
import { IconButtonProps } from './IconButton.types';
import { IconButtonFrame } from './IconButtonFrame';

export interface SvgIconButtonProps extends Omit<IconButtonProps, 'icon'> {
  icon: IconName;
}

/**
 * `IconButton` for an icon of the icon set. It renders the same markup, but
 * draws the icon with `SvgIcon`, so it does not add the flags, logos and
 * payment images to the bundle. For library components with a fixed icon.
 */
export const SvgIconButton = forwardRef<HTMLButtonElement, SvgIconButtonProps>(
  ({ icon, ...props }, ref) => (
    <IconButtonFrame
      {...props}
      defaultLabel={icon ? icon.toString() : 'unknown icon'}
      ref={ref}
    >
      <SvgIcon
        name={icon}
        aria-hidden
        size="sm"
      />
    </IconButtonFrame>
  )
);

SvgIconButton.displayName = 'SvgIconButton';
