// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { addInstanceIds } from './svg-converter-utils.mjs';

const asset = (jsx: string, imports = "import type { SVGAssetProps } from '@/types';") =>
  `${imports}

const Asset = (props: SVGAssetProps) => (
${jsx}
);
export default Asset;
`;

const GRADIENT = `  <svg {...props}>
    <path fill="url(#Asset__a)" />
    <defs>
      <linearGradient id="Asset__a" />
    </defs>
  </svg>`;

describe('addInstanceIds', () => {
  it('leaves an asset without id references unchanged', () => {
    const source = asset(
      '  <svg {...props}>\n    <path id="unused" fill="#000" />\n  </svg>'
    );
    expect(addInstanceIds(source)).toBe(source);
  });

  it('builds referenced ids from useId', () => {
    const output = addInstanceIds(asset(GRADIENT));

    expect(output).toContain("import { useId } from 'react';");
    expect(output).toContain(
      'const Asset = (props: SVGAssetProps) => {\n  const uid = useId();'
    );
    expect(output).toContain('fill={`url(#${uid}-Asset__a)`}');
    expect(output).toContain('id={`${uid}-Asset__a`}');
    expect(output).not.toContain('"url(#');
  });

  it('rewrites href references', () => {
    const output = addInstanceIds(
      asset(
        '  <svg {...props}>\n    <use href="#Asset__p" />\n    <path id="Asset__p" />\n  </svg>'
      )
    );
    expect(output).toContain('href={`#${uid}-Asset__p`}');
  });

  it('adds the hook only to the component that holds the ids', () => {
    const source = `import type { SVGAssetProps } from '@/types';

const AssetBase = ({ theme, ...props }: SVGAssetProps) => (
${GRADIENT}
);

const Asset = ({ theme, ...props }: SVGAssetProps) => (
  <AssetBase theme={theme} {...props} />
);
`;
    const output = addInstanceIds(source);

    expect(output.match(/useId\(\)/g)).toHaveLength(1);
    expect(output).toContain(
      'const AssetBase = ({ theme, ...props }: SVGAssetProps) => {'
    );
    expect(output).toContain('const Asset = ({ theme, ...props }: SVGAssetProps) => (');
  });

  it.each([
    [
      "import { SVGAttributes } from 'react';",
      "import { SVGAttributes, useId } from 'react';",
    ],
    ["import React from 'react';", "import React, { useId } from 'react';"],
  ])('merges useId into %s', (existing, merged) => {
    const output = addInstanceIds(
      asset(GRADIENT, `${existing}\nimport type { SVGAssetProps } from '@/types';`)
    );
    expect(output).toContain(merged);
    expect(output.match(/from 'react'/g)).toHaveLength(1);
  });

  it('is idempotent', () => {
    const once = addInstanceIds(asset(GRADIENT));
    expect(addInstanceIds(once)).toBe(once);
  });

  it('throws on a reference it cannot rewrite', () => {
    const source = asset(
      '  <svg {...props}>\n    <path style={{ mask: \'url(#Asset__m)\' }} />\n    <mask id="Asset__m" />\n  </svg>'
    );
    expect(() => addInstanceIds(source)).toThrow(/could not make unique/);
  });
});
