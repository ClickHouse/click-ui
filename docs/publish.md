# Publish a release

A release is a run of the workflow "Publish to npm" (`.github/workflows/publish.yml`). The
workflow picks the version, publishes to npm, updates `CHANGELOG.md`, and creates the tag and the
GitHub release. You do none of that by hand.

## Steps

1. Open [Publish to npm](https://github.com/ClickHouse/click-ui/actions/workflows/publish.yml) and
   click **Run workflow**. Leave **Use workflow from** at `main`.
2. Fill in the form. The defaults release the next version from the pending changesets.

   | Field     | Values                            | Meaning                                                                                              |
   | --------- | --------------------------------- | ---------------------------------------------------------------------------------------------------- |
   | `bump`    | `auto`, `patch`, `minor`, `major` | `auto` takes the biggest bump of the pending changesets; none gives patch. Below 1.0.0, major counts as minor. |
   | `channel` | `latest`, `rc`, `alpha`, `dev`    | `rc` and `alpha` release the next free `vX.Y.Z-rcN` or `vX.Y.Z-alphaN`. `dev`: see [Dev releases](#dev-releases). |
   | `branch`  | empty                             | Only for `channel: dev`.                                                                             |
   | `version` | empty, or `v0.16.0-rc2`           | An exact version. It wins over `bump` and `channel`. Needed for `v1.0.0`.                            |
   | `dry_run` | off, on                           | On: no `npm publish`, no `git push`, no GitHub release.                                              |

3. Click **Run workflow**. The run summary shows the version, or why the release was rejected.
4. Check [npm](https://www.npmjs.com/package/@clickhouse/click-ui) and the
   [release](https://github.com/ClickHouse/click-ui/releases). You can edit the notes now.

> [!WARNING]
> Do not create releases on the GitHub releases page. Such a release publishes nothing. Delete
> it, then follow the steps above. Its tag stays (`v*` tags cannot be deleted), so that version
> is lost: type the next free one under `version`. Only Security can remove a `v*` tag.

## Versions and npm dist-tags

| Version                                     | npm dist-tag | Rule                                            |
| ------------------------------------------- | ------------ | ----------------------------------------------- |
| `vX.Y.Z`                                    | `latest`     | Must be newer than the current `latest` on npm. |
| `vX.Y.Z-rc1`, `vX.Y.Z-rc.1`, `vX.Y.Z-beta1` | `rc`         |                                                 |
| `vX.Y.Z-alpha1`                             | `alpha`      |                                                 |
| `vX.Y.Z-dev.<branch>.g<sha>.0`              | `dev`        | Only with `channel: dev`.                       |
| Any other suffix, for example `-next1`      | none         | Refused.                                        |

- The version must not be on npm yet, and its tag must not exist yet.
- After an rc, `package.json` on `main` holds the rc version, for example `0.16.0-rc1`. The next
  `latest` with `bump: auto` is then `0.16.0`, not `0.17.0`.
- The `beta` dist-tag is retired. Install `@rc` instead.

## Changelog and release notes

- `latest` writes the pending changesets into `CHANGELOG.md`, deletes them, and commits that
  with the version bump.
- `rc` and `alpha` commit only the version bump. The changesets wait for the final release.
- The tag and the GitHub release point at the bump commit.
- The release notes are GitHub's generated notes plus the changesets: "⚠️ Upgrade notes" (major
  changes, and changesets that start with **Breaking:**) and "Good to know" (the rest).
- With no pending changeset the release still publishes, with a warning in the run summary.

## Dev releases

A dev release publishes a branch to npm, so you can try it in an app before it is merged.

1. Run the workflow from `main` with `channel: dev` and your branch under `branch`, for example
   `feat/Slider`. Leave `version` empty.
2. The run waits for an approval. Ask a reviewer of the `dev-release` environment to open the
   run and click **Review deployments**. A run with `dry_run` needs no approval.
3. Install the exact version from the run summary:

   ```sh
   npm i @clickhouse/click-ui@0.16.0-dev.feat-slider.g1a2b3c4d.0
   ```

- The version is `<next>-dev.<branch>.g<sha>.0`: the next release version, the branch name as a
  slug (at most 30 characters), and the first 8 characters of the commit.
- Install by exact version, not by `@dev`. The `dev` dist-tag points at the newest dev release
  of any branch.
- The run publishes the tip of the branch. After you push more commits, start a new run.
- A dev release skips the unit tests and has no npm provenance. It commits nothing and creates
  no tag and no GitHub release.
- Dev versions stay on npm. See the npm
  [unpublish policy](https://docs.npmjs.com/policies/unpublish).

## Canary releases

Every push to `main` publishes a canary:

```sh
npm i @clickhouse/click-ui@canary
```

- The version is `<next>-canary.g<sha>.0`, for example `0.14.0-canary.g1979c25d.0`.
- `package.json` in the repository does not change, and there is no git tag.
- The version bump commit of a release has `[skip ci]`, so it publishes no canary.

## Who can publish

Anyone with write access to the repository can start a release or a dev release. A release
asks for no approval; releases are for maintainers by team agreement, and GitHub does not
enforce it. A dev release publishes code that nobody reviewed, so it waits until a reviewer of
the `dev-release` environment approves the run.

External contributors cannot publish: **Run workflow** needs write access, the workflow has no
pull request trigger, and npm trusts only this repository.

For maintainers: the `publish` job runs in the GitHub environment `automation`. It allows `main`
and `v*` tags only, and it holds the key of the `click-ui-automation` GitHub App. The App pushes
the bump commit and the tag, past the rules that protect `main` and `v*` tags. Security manages
those rules. A dev release also starts from `main`; the workflow builds the branch's code
without credentials.

The environment `dev-release` holds no secrets. Its settings carry the gate: **Required
reviewers** (a team, so nobody keeps a list of people) and deployment branches limited to
`main`. If the environment is deleted, GitHub creates it again without reviewers and the gate
is gone.

## Known limitations

- `latest` moves forward only. The workflow refuses a patch for an older release line, for
  example `v0.10.1` after `v0.11.0`.
- Releases run one at a time, and GitHub keeps one waiting. A third release cancels the waiting
  one; start it again. Dev releases queue per branch in the same way.
- If `main` moves while a release runs, the release fails before it publishes. Retry with
  **Re-run all jobs**, not a re-run of the failed job.
- If a release fails after the package is on npm, finish it by hand:
  1. Check whether `main` has the commit `bump version to X.Y.Z [skip ci]`. If not, open a pull
     request with the version bump. For `latest`, it also carries the run's `changelog` artifact
     as `CHANGELOG.md` (kept for a day) and deletes the used changesets.
  2. A maintainer creates the release on that commit with the notes from the run summary (add
     `--prerelease` for `rc` and `alpha`):
     `gh release create vX.Y.Z --target <bump commit> --notes-file notes.md --repo ClickHouse/click-ui`
  3. If the tag `vX.Y.Z` exists on another commit, ask Security to remove it first.

  Until the tag exists, the workflow refuses new releases. If in doubt, ask in the `click-ui`
  Slack channel.
