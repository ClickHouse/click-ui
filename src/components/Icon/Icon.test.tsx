import { Icon } from '@/components/Icon';
import type { ImageName } from '@/components/Icon/Icon.types';
import { within } from '@testing-library/react';
import { renderCUI } from '@/utils/test-utils';

/**
 * These assert through the rendered public `Icon`, not through
 * `resolveAssetName` directly. The distinction matters: `Icon` used to index
 * its registry with the raw prop, so alias and deprecated names silently
 * rendered nothing while a test of the resolver alone still passed.
 */
describe('Icon', () => {
  // Names outside IconName are the whole point here, so cast at the boundary
  // the same way an untyped (JS) consumer would reach this code path.
  // Labelled, because an unlabelled icon is decorative and has no role to query.
  const renderIcon = (name: string) =>
    renderCUI(
      <Icon
        name={name as ImageName}
        aria-label="Test icon"
      />
    );

  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
  });

  it('renders a canonical icon name', () => {
    const { getByRole } = renderIcon('share');
    expect(getByRole('img')).toBeInTheDocument();
    expect(warn).not.toHaveBeenCalled();
  });

  it('renders the deprecated share-arrow name and warns (CUI-115)', () => {
    const { getByRole } = renderIcon('share-arrow');
    expect(getByRole('img')).toBeInTheDocument();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('share-arrow'));
  });

  it('resolves share-arrow to the same glyph as share', () => {
    // Scope each query to its own container - both renders share a document.
    const arrow = within(renderIcon('share-arrow').container).getByRole('img');
    const share = within(renderIcon('share').container).getByRole('img');
    expect(arrow.innerHTML).toEqual(share.innerHTML);
  });

  it('renders a deprecated PascalCase name', () => {
    const { getByRole } = renderIcon('ArrowDown');
    expect(getByRole('img')).toBeInTheDocument();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('ArrowDown'));
  });

  it('renders an alias', () => {
    // 'c#' -> 'csharp', a logo rather than an icon, so this also covers the
    // dispatch to <Logo> happening on the resolved name.
    const { getByRole } = renderIcon('c#');
    expect(getByRole('img')).toBeInTheDocument();
  });

  it('renders nothing for an unknown name', () => {
    const { queryByRole } = renderIcon('definitely-not-an-icon');
    expect(queryByRole('img')).not.toBeInTheDocument();
  });

  describe('accessible name', () => {
    it('is decorative by default: aria-hidden, no role, no token-name label', () => {
      const { container, queryByRole } = renderCUI(<Icon name="share" />);
      const svg = container.querySelector('svg');
      expect(queryByRole('img')).not.toBeInTheDocument();
      expect(svg).toHaveAttribute('aria-hidden', 'true');
      expect(svg).not.toHaveAttribute('role');
      expect(svg).not.toHaveAttribute('aria-label');
    });

    it('is exposed as an image named by aria-label', () => {
      const { getByRole } = renderCUI(
        <Icon
          name="share"
          aria-label="Share"
        />
      );
      const img = getByRole('img', { name: 'Share' });
      expect(img).not.toHaveAttribute('aria-hidden');
    });

    it('is exposed as an image named by aria-labelledby', () => {
      const { getByRole } = renderCUI(
        <>
          <span id="icon-name">Shared with you</span>
          <Icon
            name="share"
            aria-labelledby="icon-name"
          />
        </>
      );
      expect(getByRole('img', { name: 'Shared with you' })).not.toHaveAttribute(
        'aria-label'
      );
    });

    it('is exposed as an image named by title', () => {
      const { getByRole } = renderCUI(
        <Icon
          name="share"
          title="Share"
        />
      );
      expect(getByRole('img', { name: 'Share' })).toBeInTheDocument();
    });

    it('stays hidden when aria-hidden is passed along with a label', () => {
      const { queryByRole, container } = renderCUI(
        <Icon
          name="share"
          aria-hidden
          aria-label="Share"
        />
      );
      expect(queryByRole('img')).not.toBeInTheDocument();
      expect(container.querySelector('svg')).not.toHaveAttribute('aria-label');
    });

    it.each(['c#', 'visa', 'united-states'])(
      'applies the same default to the %s asset (logo, payment, flag)',
      name => {
        const { container, queryByRole } = renderCUI(<Icon name={name as ImageName} />);
        expect(queryByRole('img')).not.toBeInTheDocument();
        expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
      }
    );

    it('names a logo only with the label it is given', () => {
      const { getByRole } = renderCUI(
        <Icon
          name="clickhouse"
          aria-label="ClickHouse"
        />
      );
      expect(getByRole('img', { name: 'ClickHouse' })).toBeInTheDocument();
    });
  });

  // Regression (CUI inline-nesting fix): an icon is inline content, so its
  // wrapper must be phrasing content. A block <div> wrapper was invalid inside
  // <p>/<a> and triggered React's validateDOMNesting console.error. Rendering
  // the icon inside a <p> must stay warning-free; asserting the wrapper's tag
  // pins the mechanism so a revert to <div> is caught here, not downstream.
  it('uses an inline-valid span wrapper (no DOM-nesting warning inside a <p>)', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { getByRole } = renderCUI(
      <p>
        <Icon
          name="share"
          aria-label="Share"
        />
      </p>
    );

    expect(getByRole('img').parentElement?.tagName).toBe('SPAN');
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });
});
