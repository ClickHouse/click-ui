import { SVGAttributes } from 'react';
import { LogoProps, LogoName } from '@/components/Assets/Logos/system/types';
import { FlagName, FlagProps } from '@/components/Assets/Flags/system/types';
import { PaymentProps, PaymentName } from '@/components/Assets/Payments/system/types';
import type { AssetSize } from '@/types';
import { ICON_NAMES } from './IconCommon';

export type IconState = 'default' | 'success' | 'warning' | 'danger' | 'info';

// TODO: Concurrent type for Icon as ImageName VS IconName. Investigate
export type IconName = (typeof ICON_NAMES)[number];

/**
 * Decorative by default: with no `aria-label`, `aria-labelledby` or `title` the
 * icon renders `aria-hidden="true"`. Pass one of them to expose it as `role="img"`.
 */
export interface IconProps extends SVGAttributes<HTMLOrSVGElement> {
  /** The name of the icon to display */
  name: IconName;
  /** The color of the icon */
  color?: string;
  /** The size of the icon */
  size?: AssetSize;
  /** The visual state of the icon */
  state?: IconState;
  /** Names the icon for assistive technology, like `aria-label`. */
  title?: string;
}

type NoThemeType = {
  theme?: never;
};

type NoColorType = {
  color?: never;
};

// TODO: This is used as the type for "Icon" in several components
// the name "ImageName" is NOT correct.
export type ImageName = IconName | LogoName | FlagName | PaymentName;
export type ImageType = (
  | (Omit<IconProps, 'name'> & NoThemeType)
  | (Omit<LogoProps, 'name'> & NoColorType)
  | (Omit<FlagProps, 'name'> & NoThemeType & NoColorType)
  | (Omit<PaymentProps, 'name'> & NoThemeType & NoColorType)
) & {
  name: ImageName;
};
