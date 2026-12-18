import type { Rolldown } from 'vite';
import fs from 'fs-extra';
import path from 'path';
import { getTempDir } from './utils';

const VIRTUAL_PREFIX = 'virtual:css-module:';

export const resolveCssModule = async (
  id: string,
  importer: string | undefined,
  rootDir: string
): Promise<string | null> => {
  if (!id.endsWith('.module.css') || !importer) {
    return null;
  }

  const resolved = path.resolve(path.dirname(importer), id);
  const relative = path.relative(path.join(rootDir, 'src'), resolved);
  const jsonPath = path.join(
    getTempDir(rootDir),
    relative.replace('.module.css', '.module.json')
  );

  if (!(await fs.pathExists(jsonPath))) {
    return null;
  }

  return VIRTUAL_PREFIX + relative;
};

export const loadCssModule = async (
  id: string,
  ctx: Rolldown.PluginContext,
  rootDir: string
): Promise<string | null> => {
  if (!id.startsWith(VIRTUAL_PREFIX)) {
    return null;
  }

  const relative = id.slice(VIRTUAL_PREFIX.length);
  const jsonPath = path.join(
    getTempDir(rootDir),
    relative.replace('.module.css', '.module.json')
  );

  try {
    const json = await fs.readJson(jsonPath);
    const exports = Object.entries(json)
      .map(([k, v]) => {
        if (typeof v !== 'string') {
          ctx.warn(`Unexpected non-string value for CSS class "${k}" in ${jsonPath}`);
        }
        return `"${k}": "${String(v)}"`;
      })
      .join(',\n  ');
    return `export default {\n  ${exports}\n};`;
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    ctx.error(`Failed to load CSS module from ${jsonPath}: ${message}`);
  }
};
