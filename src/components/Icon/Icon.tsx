import { IconName, ImageName, ImageType } from './Icon.types';
import { IconGlyph } from './IconGlyph';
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

const SvgImage = ({ name: rawName, size, theme, ...props }: ImageType) => {
  // Resolve aliases and deprecated names once, before dispatching to the
  // per-asset components - they each resolve too, but only ever see the raw
  // name via the kebab-case key checks below.
  const name = resolveAssetName(rawName) as ImageName;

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
    <IconGlyph
      name={name as IconName}
      size={size}
      role="img"
      aria-label={name}
      {...props}
    />
  );
};

SvgImage.displayName = 'Icon';

export { SvgImage as Icon };
