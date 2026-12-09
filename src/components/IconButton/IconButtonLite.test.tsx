import { createRef, type ReactNode } from 'react';
import { IconButton } from '@/components/IconButton';
import { IconButtonLite } from '@/components/IconButton/IconButtonLite';
import { renderCUI } from '@/utils/test-utils';

const markupOf = (node: ReactNode) => {
  const { container } = renderCUI(<div data-testid="host">{node}</div>);
  return container.querySelector('[data-testid="host"]')?.innerHTML;
};

describe('IconButtonLite', () => {
  it('renders the same markup as IconButton', () => {
    expect(markupOf(<IconButtonLite icon="cross" />)).toEqual(
      markupOf(<IconButton icon="cross" />)
    );
  });

  it('passes the variant, size, label and other props as IconButton does', () => {
    const props = {
      type: 'ghost',
      size: 'xs',
      htmlType: 'submit',
      disabled: true,
      className: 'consumer-class',
      'aria-label': 'Close',
      'data-testid': 'close',
      title: 'Close the panel',
    } as const;

    expect(
      markupOf(
        <IconButtonLite
          icon="cross"
          {...props}
        />
      )
    ).toEqual(
      markupOf(
        <IconButton
          icon="cross"
          {...props}
        />
      )
    );
  });

  it('forwards the ref to the button', () => {
    const ref = createRef<HTMLButtonElement>();
    const { getByRole } = renderCUI(
      <IconButtonLite
        icon="cross"
        ref={ref}
      />
    );

    expect(ref.current).toBe(getByRole('button'));
  });
});
