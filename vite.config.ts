import { BuildOptions, defineConfig, mergeConfig } from 'vite';
import { defineConfig as defineVitestConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';
import dts from 'vite-plugin-dts';
import { externalizeDeps } from 'vite-plugin-externalize-deps';
import tsconfigPaths from 'vite-tsconfig-paths';
import { visualizer } from 'rollup-plugin-visualizer';
import { cssColocatePlugin } from './plugins/css-colocate';
import { generateScopedName } from './plugins/css-colocate/utils';
import { wrapInClickuiLayers } from './plugins/css-colocate/postcss-clickui-layers';
import { addDtsImportExtensions } from './plugins/dts-import-extensions';

const srcDir = path.resolve(__dirname, 'src').replace(/\\/g, '/');
const typesDir = path.resolve(__dirname, 'dist/types');

const createEntryFileNames = (ext: 'js' | 'cjs') => {
  return (chunkInfo: { name: string }) => {
    const parts = chunkInfo.name.split('/');
    if (parts.length >= 2) {
      const fileName = parts[parts.length - 1];
      const dirName = parts[parts.length - 2];
      // NOTE: Solve import name redundancy for better API
      // by preferring default build name as index
      // e.g. Button/Button -> Button
      if (fileName === dirName) {
        parts[parts.length - 1] = 'index';
        return `${parts.join('/')}.${ext}`;
      }
    }
    return `${chunkInfo.name}.${ext}`;
  };
};

const toCommonJsSyntaxHighlighterPath = (id: string) =>
  id.replace('react-syntax-highlighter/dist/esm/', 'react-syntax-highlighter/dist/cjs/');

const useClientEntries = new Set(['index', 'hooks/index', 'providers/index']);

const buildOptions: BuildOptions = {
  target: 'esnext',
  emptyOutDir: true,
  // WARNING: Do not minify unbundled builds
  // Consumer will perform a final minification of app
  // Minifiers often modify var names and collapse logic
  // which makes static analysis challenging
  minify: false,
  lib: {
    entry: {
      index: path.resolve(srcDir, 'index.ts'),
      'hooks/index': path.resolve(srcDir, 'hooks/index.ts'),
      'providers/index': path.resolve(srcDir, 'providers/index.ts'),
    },
  },
  rollupOptions: {
    output: [
      {
        format: 'es',
        dir: 'dist/esm',
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: createEntryFileNames('js'),
        chunkFileNames: '[name].js',
        // NOTE: assetFileNames is set at build level (Vite requires same pattern for all outputs)
        banner: chunk => (useClientEntries.has(chunk.name) ? `'use client';` : ''),
      },
      {
        format: 'cjs',
        dir: 'dist/cjs',
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: createEntryFileNames('cjs'),
        chunkFileNames: '[name].cjs',
        // NOTE: assetFileNames is set at build level (Vite requires same pattern for all outputs)
        banner: chunk => (useClientEntries.has(chunk.name) ? `'use client';` : ''),
        exports: 'named',
        strict: true,
        paths: toCommonJsSyntaxHighlighterPath,
      },
    ],
  },
  sourcemap: true,
};

const viteConfig = defineConfig({
  publicDir: false,
  legacy: { inconsistentCjsInterop: true },
  css: {
    modules: {
      // Generate predictable class names for debugging in dev
      generateScopedName,
    },
    // Wrap component CSS in the `clickui` cascade layer. Runs in Vite's native
    // CSS pipeline (before its modules transform, so it sees the original BEM
    // names) — this covers dev, Storybook, the visual-regression suite, and the
    // combined dist `click-ui.css`, keeping their cascade identical to what the
    // per-component dist files get from css-preprocess.ts.
    postcss: {
      // Vite bundles its own `postcss` install — structurally identical to the
      // repo's top-level `postcss` but a distinct nominal type, so the plugin's
      // `Plugin` type is not assignable to Vite's. It is runtime-compatible with
      // both; `any` is the escape hatch for the duplicate-package type clash.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      plugins: [wrapInClickuiLayers() as any],
    },
  },
  plugins: [
    react(),
    dts({
      outDir: 'dist/types',
      include: ['src/**/*'],
      exclude: [
        '**/*.stories.*',
        '**/*.test.*',
        '**/*.mdx',
        'src/App.tsx',
        'src/main.tsx',
        'src/examples/**',
        'src/assets/**',
        'src/stories/**',
      ],
      beforeWriteFile: (filePath, content) => ({
        filePath,
        content: addDtsImportExtensions(
          content,
          path.join(srcDir, path.relative(typesDir, path.dirname(filePath)))
        ),
      }),
    }),
    externalizeDeps({
      deps: true,
      devDeps: false,
      nodeBuiltins: true,
      optionalDeps: true,
      peerDeps: true,
      useFile: path.join(process.cwd(), 'package.json'),
    }),
    tsconfigPaths(),
    cssColocatePlugin(),
    // WARNING: Keep the visualizer last
    ...(process.env.ANALYZE === 'true'
      ? [
          visualizer({
            open: true,
            gzipSize: true,
            brotliSize: true,
            filename: './tmp/stats.html',
          }),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': srcDir,
    },
  },
  build: buildOptions,
});

const vitestConfig = defineVitestConfig({
  // Let Vitest read setup files from a parent checkout's node_modules when run
  // from a git worktree. See https://github.com/ClickHouse/click-ui/pull/1071
  server: { fs: { strict: false } },
  test: {
    environment: 'jsdom',
    // Playwright visual specs are separate, see ./tests
    include: [
      'src/**/*.{test,spec}.{ts,tsx}',
      'plugins/**/*.{test,spec}.{ts,tsx}',
      '.scripts/**/*.{test,spec}.{ts,tsx}',
    ],
    exclude: ['node_modules', 'dist', 'build', 'storybook-static', '.storybook'],
    globals: true,
    watch: false,
    setupFiles: ['@testing-library/jest-dom', './setupTests.ts'],
  },
});

export default mergeConfig(viteConfig, vitestConfig);
