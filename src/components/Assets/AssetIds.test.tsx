import type { ComponentType } from 'react';
import type { SVGAssetProps } from '@/types';
import { renderCUI } from '@/utils/test-utils';
import FlagsDark from '@/components/Assets/Flags/system/FlagsDark';
import FlagsLight from '@/components/Assets/Flags/system/FlagsLight';
import IconsDark from '@/components/Assets/Icons/system/IconsDark';
import IconsLight from '@/components/Assets/Icons/system/IconsLight';
import LogosDark from '@/components/Assets/Logos/system/LogosDark';
import LogosLight from '@/components/Assets/Logos/system/LogosLight';
import PaymentsDark from '@/components/Assets/Payments/system/PaymentsDark';
import PaymentsLight from '@/components/Assets/Payments/system/PaymentsLight';

const registries: Record<string, Record<string, ComponentType<SVGAssetProps>>> = {
  FlagsDark,
  FlagsLight,
  IconsDark,
  IconsLight,
  LogosDark,
  LogosLight,
  PaymentsDark,
  PaymentsLight,
};

const assets = Object.entries(registries).flatMap(([registry, components]) =>
  Object.entries(components).map(([name, Component]) => ({
    label: `${registry}.${name}`,
    Component,
  }))
);

const referenceOf = ({ name, value }: Attr) => {
  if (name === 'href' || name === 'xlink:href') {
    return value.startsWith('#') ? value.slice(1) : null;
  }
  return /url\(#([^)]+)\)/.exec(value)?.[1] ?? null;
};

const wiringOf = (root: Element) => {
  const elements = Array.from(root.querySelectorAll('*'));
  const ids = elements.map(element => element.id).filter(Boolean);
  const refs = elements
    .flatMap(element => Array.from(element.attributes).map(referenceOf))
    .filter(ref => ref !== null);
  return { ids, refs };
};

describe('Asset ids', () => {
  it.each(assets)('$label keeps its id references inside each copy', ({ Component }) => {
    const { container } = renderCUI(
      <>
        <span data-copy="first">
          <Component />
        </span>
        <span data-copy="second">
          <Component />
        </span>
      </>
    );
    const first = wiringOf(container.querySelector('[data-copy="first"]')!);
    const second = wiringOf(container.querySelector('[data-copy="second"]')!);

    for (const { ids, refs } of [first, second]) {
      expect(new Set(ids).size).toBe(ids.length);
      expect(refs.filter(ref => !ids.includes(ref))).toEqual([]);
    }
    expect(first.refs.filter(ref => second.ids.includes(ref))).toEqual([]);
  });
});
