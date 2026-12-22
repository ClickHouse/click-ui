import { Flag } from '@/components/Assets/Flags/system/Flag';
import { renderCUI } from '@/utils/test-utils';

describe('Flag', () => {
  it('renders a geometric flag as inline SVG paths', () => {
    const { getByRole } = renderCUI(<Flag name="france" />);
    const flag = getByRole('img', { name: 'france' });
    expect(flag.tagName.toLowerCase()).toBe('svg');
    expect(flag.querySelector('path')).toBeInTheDocument();
    expect(flag.querySelector('image')).not.toBeInTheDocument();
  });

  // Emblem flags (Spain, Mexico, ...) ship as a rasterized WebP inside the svg
  // wrapper; this guards them against silently reverting to full-detail vector.
  it('renders an emblem flag as an inline WebP image', () => {
    const { getByRole } = renderCUI(<Flag name="spain" />);
    const flag = getByRole('img', { name: 'spain' });
    expect(flag.tagName.toLowerCase()).toBe('svg');
    const image = flag.querySelector('image');
    expect(image).toBeInTheDocument();
    expect(image?.getAttribute('href')).toMatch(/^data:image\/webp;base64,/);
  });
});
