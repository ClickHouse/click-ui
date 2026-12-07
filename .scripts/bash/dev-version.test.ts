// @vitest-environment node
import { execFileSync, type SpawnSyncReturns } from 'node:child_process';
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// Invoked directly (not via `bash <script>`), the way .github/workflows/publish.yml does.
const SCRIPT = fileURLToPath(new URL('./dev-version', import.meta.url));
const DIST_TAG_SCRIPT = fileURLToPath(
  new URL('./npm-dist-tag-for-version', import.meta.url)
);
const SHA = '1a2b3c4d5e6f708192a3b4c5d6e7f80912345678';

const run = (...args: string[]): string =>
  execFileSync(SCRIPT, args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();

const runExpectingFailure = (...args: string[]): string => {
  try {
    run(...args);
  } catch (error) {
    const { status, stderr } = error as SpawnSyncReturns<string>;
    expect(status).toBe(1);
    expect(stderr).toContain('❌');
    return stderr;
  }
  throw new Error(`expected exit 1 for: ${JSON.stringify(args)}`);
};

describe('dev-version', () => {
  it('is executable', () => {
    // A lost exec bit would otherwise fail every test below with a confusing error.
    expect(statSync(SCRIPT).mode & 0o111).not.toBe(0);
  });

  it.each([
    ['feat/slider', 'feat-slider'],
    ['Feat/Slider', 'feat-slider'],
    ['chore/release-updates-gh', 'chore-release-updates-gh'],
    ['fix/CUI-123_date--picker', 'fix-cui-123-date-picker'],
    ['/feat//x/', 'feat-x'],
    ['dependabot/npm_and_yarn/storybook-10.6.0', 'dependabot-npm-and-yarn-storyb'],
    ['feat/abcdefghijklmnopqrstuvwx-yz', 'feat-abcdefghijklmnopqrstuvwx'], // no "-" left at the cut
    ['feat/ümlaut', 'feat-mlaut'],
    ['1234', '1234'],
  ])('%s becomes the slug %s', (branch, slug) => {
    expect(run('0.16.0', branch, SHA)).toBe(`0.16.0-dev.${slug}.g1a2b3c4d.0`);
  });

  it('keeps an all-digit sha valid semver', () => {
    expect(run('0.16.0', 'main', '0123456789012345678901234567890123456789')).toBe(
      '0.16.0-dev.main.g01234567.0'
    );
  });

  it('prints versions that npm-dist-tag-for-version publishes to dev', () => {
    for (const branch of ['feat/slider', '1234', 'a', 'x'.repeat(60)]) {
      const version = run('0.16.0', branch, SHA);
      expect(execFileSync(DIST_TAG_SCRIPT, [version], { encoding: 'utf8' }).trim()).toBe(
        'dev'
      );
    }
  });

  it.each([['---'], ['/'], ['ÄÖÜ'], ['0123'], ['0']])(
    'rejects the branch %j, which gives no usable identifier',
    branch => {
      expect(runExpectingFailure('0.16.0', branch, SHA)).toContain('no usable');
    }
  );

  it.each([
    [[]],
    [['0.16.0', 'feat/x']],
    [['v0.16.0', 'feat/x', SHA]],
    [['0.16.0-rc1', 'feat/x', SHA]],
    [['0.16.0', 'feat/x', '1A2B3C4D']],
    [['0.16.0', 'feat/x', '1a2b3c4']],
    [['0.16.0', 'feat/x', SHA, 'extra']],
  ])('rejects the arguments %j', args => {
    expect(runExpectingFailure(...args)).toContain('Usage');
  });
});
