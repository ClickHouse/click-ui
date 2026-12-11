import { forwardRef } from 'react';
import { Icon } from '@/components/Icon';
import { IconButtonProps } from './IconButton.types';
import { IconButtonFrame } from './IconButtonFrame';

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, ...props }, ref) => (
    <IconButtonFrame
      {...props}
      defaultLabel={icon ? icon.toString() : 'unknown icon'}
      ref={ref}
    >
      <Icon
        name={icon}
        aria-hidden
        size="sm"
      />
    </IconButtonFrame>
  )
);

IconButton.displayName = 'IconButton';
