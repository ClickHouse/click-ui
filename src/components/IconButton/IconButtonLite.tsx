import { forwardRef } from 'react';
import type { IconName } from '@/components/Icon';
import { IconLite } from '@/components/Icon/IconLite';
import { IconButtonProps } from './IconButton.types';
import { IconButtonFrame } from './IconButtonFrame';

export interface IconButtonLiteProps extends Omit<IconButtonProps, 'icon'> {
  icon: IconName;
}

/**
 * Temporary: CUI-333 removes this component and `IconLite`.
 *
 * `IconButton` for an icon of the icon set. It renders the same markup, but
 * draws the icon with `IconLite`, so it does not add the flags, logos and
 * payment images to the bundle. For library components with a fixed icon.
 */
export const IconButtonLite = forwardRef<HTMLButtonElement, IconButtonLiteProps>(
  ({ icon, ...props }, ref) => (
    <IconButtonFrame
      {...props}
      defaultLabel={icon ? icon.toString() : 'unknown icon'}
      ref={ref}
    >
      <IconLite
        name={icon}
        aria-hidden
        size="sm"
      />
    </IconButtonFrame>
  )
);

IconButtonLite.displayName = 'IconButtonLite';
