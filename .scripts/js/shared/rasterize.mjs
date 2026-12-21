/*
 ** Build-time only. Rasterizes an SVG to a WebP data URI and emits a flag
 ** component that renders it inside an <svg> wrapper. Used by the asset
 ** converter for emblem flags whose vector detail is invisible at icon sizes
 ** (Spain, Mexico, ...). Never imported by runtime library code.
 */

import { chromium } from '@playwright/test';

// Force the root <svg>'s pixel size to the render target so it rasterizes
// crisply at that resolution, rather than depending on the engine to re-scale
// the SVG's (tiny) intrinsic size — the viewBox keeps the artwork intact.
const sizeSvgTo = (svg, width, height) => {
  const end = svg.indexOf('>') + 1;
  const open = svg
    .slice(0, end)
    .replace(/\swidth="[^"]*"/, '')
    .replace(/\sheight="[^"]*"/, '')
    .replace(/>$/, ` width="${width}" height="${height}">`);
  return open + svg.slice(end);
};

/**
 * Rasterize an SVG string to a `data:image/webp;base64,...` URI.
 * Renders at `width`x(width*2/3) to match the 3:2 flag ratio; 128px covers the
 * 64px (xxl) display cap at 2x. Rounded corners survive as WebP alpha.
 */
export const svgToWebpDataUri = async (svg, { width = 128, quality = 0.9 } = {}) => {
  const height = Math.round((width * 2) / 3);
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

/**
 * `.tsx` source for a flag whose artwork is a rasterized WebP. Mirrors the
 * shape of SVGR-generated flag components (same SVGAssetProps, same `{...props}`
 * spread onto the root <svg>, default export) so the Flag/Icon render path,
 * size classes, and role/aria-label all keep working unchanged.
 */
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
