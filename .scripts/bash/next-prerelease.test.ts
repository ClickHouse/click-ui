// @vitest-environment node
import { execFileSync, type SpawnSyncReturns } from 'node:child_process';
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// Invoked directly (not via `bash <script>`), the way .github/workflows/publish.yml does.
const SCRIPT = fileURLToPath(new URL('./next-prerelease', import.meta.url));
const DIST_TAG_SCRIPT = fileURLToPath(
  new URL('./npm-dist-tag-for-version', import.meta.url)
);

const run = (published: string[], ...args: string[]): string =>
  execFileSync(SCRIPT, args, {
    encoding: 'utf8',
    input: published.join('\n'),
    stdio: ['pipe', 'pipe', 'pipe'],
  }).trim();

const runExpectingFailure = (...args: string[]): string => {
  try {
    run([], ...args);
  } catch (error) {
    const { status, stderr } = error as SpawnSyncReturns<string>;
    expect(status).toBe(1);
    expect(stderr).toContain('❌');
    return stderr;
  }
  throw new Error(`expected exit 1 for: ${JSON.stringify(args)}`);
};

describe('next-prerelease', () => {
  it('is executable', () => {
    // A lost exec bit would otherwise fail every test below with a confusing error.
    expect(statSync(SCRIPT).mode & 0o111).not.toBe(0);
  });

  it.each([
    [[], 'rc', '0.16.0-rc1'],
    [['0.15.0', '0.16.0-alpha1'], 'rc', '0.16.0-rc1'],
    [['0.16.0-rc1'], 'rc', '0.16.0-rc2'],
    [['0.16.0-rc1', '0.16.0-rc.3', '0.16.0-rc2'], 'rc', '0.16.0-rc4'], // highest, any form
    [['0.16.0-rc9', '0.16.0-rc10'], 'rc', '0.16.0-rc11'], // numeric, not text order
    [['0.15.0-rc7', '0.16.1-rc5', '1.16.0-rc3'], 'rc', '0.16.0-rc1'], // other versions
    [['0.16.0-rc', '0.16.0-rc1.1', '0.16.0-rcx2', '0.16.0-beta4'], 'rc', '0.16.0-rc1'],
    [['0x16x0-rc5', '0.160.0-rc5', '10.16.0-rc5'], 'rc', '0.16.0-rc1'], // the dots are literal
    [['0.16.0-alpha2', '0.16.0-rc5'], 'alpha', '0.16.0-alpha3'],
  ])('with %j on npm, %s gives %s', (published, channel, next) => {
    expect(run(published, '0.16.0', channel)).toBe(next);
  });

  it('reads the last line without a trailing newline', () => {
    expect(run(['0.16.0-rc1', '0.16.0-rc2'], '0.16.0', 'rc')).toBe('0.16.0-rc3');
  });

  it('prints versions that npm-dist-tag-for-version publishes to the same channel', () => {
    for (const channel of ['rc', 'alpha']) {
      const version = run(['0.16.0-rc1'], '0.16.0', channel);
      expect(execFileSync(DIST_TAG_SCRIPT, [version], { encoding: 'utf8' }).trim()).toBe(
        channel
      );
    }
  });

  it.each([
    [[]],
    [['0.16.0']],
    [['v0.16.0', 'rc']],
    [['0.16.0-rc1', 'rc']],
    [['0.16', 'rc']],
    [['0.16.0', 'beta']],
    [['0.16.0', 'dev']],
    [['0.16.0', 'RC']],
    [['0.16.0', 'rc', 'extra']],
  ])('rejects the arguments %j', args => {
    expect(runExpectingFailure(...args)).toContain('Usage');
  });
});
