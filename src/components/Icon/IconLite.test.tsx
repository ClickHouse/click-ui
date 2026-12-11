import type { ReactNode } from 'react';
import { Icon } from '@/components/Icon';
import type { ImageName } from '@/components/Icon';
import { ICON_NAMES } from '@/components/Icon/IconCommon';
import { IconLite } from '@/components/Icon/IconLite';
import { renderCUI } from '@/utils/test-utils';

const markupOf = (node: ReactNode) => {
  const { container } = renderCUI(<div data-testid="host">{node}</div>);
  return container.querySelector('[data-testid="host"]')?.innerHTML;
};

describe('IconLite', () => {
  it.each(ICON_NAMES)('renders %s with the same markup as Icon', name => {
    expect(markupOf(<IconLite name={name} />)).toEqual(markupOf(<Icon name={name} />));
  });

  it('passes size, state, color, dimensions and other props as Icon does', () => {
    const props = {
      size: 'lg',
      state: 'danger',
      color: 'red',
      width: 20,
      height: 20,
      className: 'consumer-class',
      'aria-hidden': true,
      'data-testid': 'glyph',
    } as const;

    expect(
      markupOf(
        <IconLite
          name="check"
          {...props}
        />
      )
    ).toEqual(
      markupOf(
        <Icon
          name="check"
          {...props}
        />
      )
    );
  });

  it('resolves a deprecated name and labels the icon with the resolved name', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { getByRole } = renderCUI(
      <IconLite name={'ArrowDown' as ImageName as 'arrow-down'} />
    );

    expect(getByRole('img')).toHaveAttribute('aria-label', 'arrow-down');
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('ArrowDown'));
    warn.mockRestore();
  });

  it('renders nothing for a name that is not an icon', () => {
    // A flag, logo or payment name needs `Icon`, which knows those sets.
    const { queryByRole } = renderCUI(
      <IconLite name={'spain' as ImageName as 'check'} />
    );
    expect(queryByRole('img')).not.toBeInTheDocument();
  });
});
