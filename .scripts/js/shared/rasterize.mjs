// Build-time only; never imported by runtime library code.

import { chromium } from '@playwright/test';

// Force the root <svg> to the render target's pixel size so it rasterizes at that resolution instead of its tiny intrinsic size, while the viewBox keeps the artwork intact.
const sizeSvgTo = (svg, width, height) =>
  svg.replace(/<svg\b([^>]*)>/, (_, attrs) => {
    const cleaned = attrs
      .replace(/\swidth=(["'])[^"']*\1/, '')
      .replace(/\sheight=(["'])[^"']*\1/, '');
    return `<svg${cleaned} width="${width}" height="${height}">`;
  });

// Aspect ratio from the SVG's own viewBox so non-3:2 artwork is not distorted; falls back to 3:2.
const aspectRatio = svg => {
  const match = svg.match(/viewBox=["']\s*[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)/);
  return match ? Number(match[1]) / Number(match[2]) : 3 / 2;
};

/** Rasterize an SVG to a `data:image/webp` URI at `width` across; 128px covers the 64px (xxl) display cap at 2x and rounded corners survive as WebP alpha. */
export const svgToWebpDataUri = async (svg, { width = 128, quality = 0.9 } = {}) => {
  const height = Math.round(width / aspectRatio(svg));
  const sized = sizeSvgTo(svg, width, height);
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined;
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });
    const uri = await page.evaluate(
      async ({ svg, width, height, quality }) => {
        const img = await new Promise((resolve, reject) => {
          const image = new Image();
          image.onload = () => resolve(image);
          image.onerror = () => reject(new Error('SVG failed to load'));
          image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        });
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/webp', quality);
      },
      { svg: sized, width, height, quality }
    );
    if (!uri || !uri.startsWith('data:image/webp')) {
      throw new Error('Rasterization did not produce a WebP data URI');
    }
    return uri;
  } finally {
    await browser.close();
  }
};

/** `.tsx` source for a flag whose artwork is a rasterized WebP, mirroring the SVGR flag shape (same SVGAssetProps, `{...props}` on the root <svg>, default export) so the Flag/Icon render path, size classes, and role/aria-label keep working unchanged. */
export const webpFlagComponent = (constName, dataUri) =>
  `import type { SVGAssetProps } from '@/types';

const ${constName} = (props: SVGAssetProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={30}
    height={20}
    viewBox="0 0 30 20"
    {...props}
  >
    <image
      href="${dataUri}"
      width={30}
      height={20}
      preserveAspectRatio="xMidYMid meet"
    />
  </svg>
);
export default ${constName};
`;
