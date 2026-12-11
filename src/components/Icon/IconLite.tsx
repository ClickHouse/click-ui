import { resolveAssetName } from '@/components/Assets/config';
import { IconName, IconProps } from './Icon.types';
import { IconGlyph } from './IconGlyph';

/**
 * Temporary: CUI-333 removes this component and `IconButtonLite`.
 *
 * An icon of the icon set, with the same markup that `Icon` renders for an
 * icon name. Unlike `Icon`, it does not import the flag, logo and payment
 * images, so a component that only draws icons does not add them to the
 * bundle of an app. Use it where the name is an `IconName`; use `Icon` where a
 * prop accepts any `ImageName`.
 */
export const IconLite = ({ name: rawName, size, ...props }: IconProps) => {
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

IconLite.displayName = 'IconLite';
