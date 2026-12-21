// @vitest-environment node
import { execFileSync, type SpawnSyncReturns } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';

// Invoked directly (not via `bash <script>`), the way the workflows do.
const SCRIPT = fileURLToPath(new URL('./next-version', import.meta.url));
const PACKAGE = '@clickhouse/click-ui';

const projectDirs: string[] = [];

afterAll(() => {
  for (const dir of projectDirs) {
    rmSync(dir, { recursive: true, force: true });
  }
});

// A project dir with this package.json version and one .changeset file per entry.
const project = (version: string, changesets: Record<string, string> = {}): string => {
  const dir = mkdtempSync(join(tmpdir(), 'next-version-'));
  projectDirs.push(dir);
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: PACKAGE, version }));
  mkdirSync(join(dir, '.changeset'));
  writeFileSync(join(dir, '.changeset', 'config.json'), '{}');
  for (const [file, text] of Object.entries(changesets)) {
    writeFileSync(join(dir, '.changeset', file), text);
  }
  return dir;
};

const changeset = (type: string, quote = "'"): string =>
  `---\n${quote}${PACKAGE}${quote}: ${type}\n---\n\nSome change.\n`;

const withBumps = (version: string, ...bumps: string[]): string =>
  project(
    version,
    Object.fromEntries(
      bumps.map((type, index) => [`change-${index}.md`, changeset(type)])
    )
  );

const run = (dir: string, ...args: string[]): string =>
  execFileSync(SCRIPT, args, {
    cwd: dir,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();

const runExpectingFailure = (dir: string, ...args: string[]): string => {
  try {
    run(dir, ...args);
  } catch (error) {
    const { status, stderr } = error as SpawnSyncReturns<string>;
    expect(status).toBe(1);
    expect(stderr).toContain('❌');
    return stderr;
  }
  throw new Error(`expected exit 1 for: ${JSON.stringify(args)}`);
};

describe('next-version', () => {
  it('is executable', () => {
    // A lost exec bit would otherwise fail every test below with a confusing error.
    expect(statSync(SCRIPT).mode & 0o111).not.toBe(0);
  });

  it.each([
    ['0.12.0', ['minor'], '0.13.0'],
    ['0.12.0', ['patch'], '0.12.1'],
    ['0.12.0', ['major'], '0.13.0'], // major counts as minor below 1.0.0
    ['0.12.0', ['none'], '0.12.1'],
    ['0.12.0', [], '0.12.1'],
    ['0.12.0', ['patch', 'minor', 'patch'], '0.13.0'], // the biggest wins
    ['1.2.3', ['major'], '2.0.0'],
    ['1.2.3', ['minor'], '1.3.0'],
    ['0.13.0-rc1', ['major'], '0.13.0'], // a prerelease bumps to the release it precedes
    ['0.13.0-rc1', ['patch'], '0.13.0'],
    ['0.13.1-rc1', ['minor'], '0.14.0'],
    ['1.0.0-rc1', ['major'], '1.0.0'],
    ['1.1.0-rc1', ['major'], '2.0.0'],
  ])('auto: %s with %j changesets gives %s', (version, bumps, next) => {
    expect(run(withBumps(version, ...bumps), 'auto')).toBe(next);
  });

  it.each([
    ['0.12.0', 'patch', '0.12.1'],
    ['0.12.0', 'minor', '0.13.0'],
    ['0.12.0', 'major', '1.0.0'], // an explicit major is a real major
    ['0.13.0-rc1', 'patch', '0.13.0'],
    ['0.13.0-rc1', 'minor', '0.13.0'],
  ])(
    '%s with an explicit %s gives %s, whatever the changesets say',
    (version, bump, next) => {
      expect(run(withBumps(version, 'minor'), bump)).toBe(next);
    }
  );

  it('reads double-quoted, unquoted, CRLF and empty frontmatter', () => {
    const dir = project('0.12.0', {
      'a.md': changeset('patch', '"'),
      'b.md': `---\r\n${PACKAGE}: minor\r\n---\r\n\r\nText.\r\n`,
      'c.md': '---\n---\n\nAn empty changeset.\n',
    });
    expect(run(dir, 'auto')).toBe('0.13.0');
  });

  it('ignores README.md in any case, dot files, other files and a missing .changeset directory', () => {
    const dir = project('0.12.0', {
      'README.md': 'No frontmatter here.\n',
      'readme.md': 'No frontmatter here.\n',
      '.draft.md': changeset('major'),
      'notes.txt': changeset('major'),
    });
    expect(run(dir, 'auto')).toBe('0.12.1');
    rmSync(join(dir, '.changeset'), { recursive: true });
    expect(run(dir, 'auto')).toBe('0.12.1');
  });

  it('does not read --- in the body as frontmatter', () => {
    const dir = project('0.12.0', {
      'a.md': `${changeset('patch')}\n---\n\n${PACKAGE}: major\n`,
    });
    expect(run(dir, 'auto')).toBe('0.12.1');
  });

  it.each([[[]], [['']], [['Auto']], [['prerelease']], [['auto', 'auto']]])(
    'rejects the arguments %j',
    args => {
      expect(runExpectingFailure(withBumps('0.12.0'), ...args)).toContain('Usage');
    }
  );

  it.each([
    ['no frontmatter', 'Just text.\n', 'no --- frontmatter'],
    ['an unknown bump type', changeset('mayor'), 'cannot read'],
    ['a line it cannot read', `---\n${PACKAGE} minor\n---\n`, 'cannot read'],
    ['another package', "---\n'@clickhouse/other': minor\n---\n", '"@clickhouse/other"'],
  ])('fails on a changeset with %s', (_, text, message) => {
    expect(runExpectingFailure(project('0.12.0', { 'bad.md': text }), 'auto')).toContain(
      message
    );
  });

  it('fails on a package version that is not semver', () => {
    expect(runExpectingFailure(withBumps('garbage', 'minor'), 'auto')).toContain(
      'is not X.Y.Z'
    );
  });
});
