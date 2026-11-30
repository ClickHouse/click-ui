import { Separator } from '@/components/Separator';
import { renderCUI } from '@/utils/test-utils';

describe('Separator', () => {
  it('renders a horizontal separator by default', () => {
    const { getByRole } = renderCUI(<Separator size="md" />);
    const separator = getByRole('separator');
    expect(separator).toHaveAttribute('data-orientation', 'horizontal');
    expect(separator).toHaveAttribute('aria-orientation', 'horizontal');
  });

  it('renders a vertical separator', () => {
    const { getByRole } = renderCUI(
      <Separator
        size="md"
        orientation="vertical"
      />
    );
    const separator = getByRole('separator');
    expect(separator).toHaveAttribute('data-orientation', 'vertical');
    expect(separator).toHaveAttribute('aria-orientation', 'vertical');
  });

  it('is hidden from assistive technology when decorative', () => {
    const { queryByRole, getByTestId } = renderCUI(
      <Separator
        size="md"
        decorative
        data-testid="line"
      />
    );
    expect(queryByRole('separator')).not.toBeInTheDocument();
    const separator = getByTestId('line');
    expect(separator).toHaveAttribute('role', 'none');
    expect(separator).not.toHaveAttribute('aria-orientation');
    expect(separator).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('cannot be focused', () => {
    const { getByRole } = renderCUI(<Separator size="md" />);
    expect(getByRole('separator')).not.toHaveAttribute('tabindex');
  });

  it('passes className and attributes to the element', () => {
    const { getByRole } = renderCUI(
      <Separator
        size="md"
        className="custom"
        id="line"
      />
    );
    const separator = getByRole('separator');
    expect(separator).toHaveClass('custom');
    expect(separator).toHaveAttribute('id', 'line');
  });
});
