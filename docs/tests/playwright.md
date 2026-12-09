# Playwright

Playwright provide us the ability to do end-to-end testing, headless browser testing, amongst others; local visual regression testing as an alternative to Chromatic's cloud-based approach.

Use Playwright when you need to:

- Faster feedback loops during active development
- Full control over test execution and baselines, e.g. snapshots or screenshots
- OS specific visual testing

> [!TIP]
> Use Playwright for rapid local development, (e.g. if you need fast feedback loop) and Chromatic for team reviews and CI/CD.

## Requirements

- [Docker](http://docker.com/)

## Visual regression testing locally

Visual regression tests are operating system dependent.

Screenshots generated on macOS will differ from Linux or Windows due to font rendering, anti-aliasing, and browser engine differences.

To mitigate differences across operating systems, our visual regression tests are Dockerized for consistent visual regression testing.

### Docker (Ubuntu Linux)

All visual tests run in Docker (Ubuntu Linux) by default for consistency with CI:

```sh
yarn test:visual          # Run tests
yarn test:visual:update   # Update snapshots
yarn test:visual:ui       # UI mode (opens at http://localhost:8282)
yarn test:visual:report   # View HTML report
yarn test:visual names    # List the component names you can scope a run to
```

> [!TIP]
> `test:visual` and `test:visual:update` accept a component name, e.g.
> `yarn test:visual CodeBlock`. See [Run a single component](#run-a-single-component).

> [!NOTE]
> The port number is declared in the Docker compose and playwright-docker bash script, which should be in sync.

Snapshots are saved with `-linux` suffix to match CI environments.

For this reason at time of writing, the following snaptshots are ignored:

```sh
# The snapshots which are generally persisted for comparison
**.ts-snapshots

# These are generated during test runner, generally ignored
tests/**/*-actual.png
tests/**/*-diff.png
test-results
```

### Generating snapshots for comparison

You MUST generate the snapshots you want to compare against. At time of writing, the team's using Chromatic for visual regression testing.

> [!WARNING]
> If you are reading this document, you should be aware that this provides you with custom control for advanced needs only! It does not provide you with the setup for cross-operating system, e.g. docker linux.
> This workflow does NOT expect you to store your favourite OS image/snapshots in the repository, it's for your own usage, or fast feedback loop only!

To generate snapshots, you'll have to manually checkout/switch to the target commit in history and run the `test:visual` to generate it and return back to your ongoing feature branch. Alternatively, you can store snapshots separately and place them at your need.

Hypothetically, you could use the following workflow to facilitate:

```sh
# Switch to a target/stable version of your liking
git checkout <COMMIT-STABLE-VERSION>
# Generate the snapshots against your target version
yarn test:visual
# Check if snapshots generated?
find ./tests -type f -name '**.ts-snapshots*'
# Once happy return to feature branch
git checkout <FEATURE-BRANCH>
# Run the tests
yarn test:visual
```

When intentional visual changes are made, update baselines:

> [!WARNING]
> Only update baselines when visual changes are intentional and reviewed.

```sh
yarn test:visual:update
```

### Running tests locally

Execute all visual regression tests by running:

```sh
yarn test:visual
```

Alternatively, launch UI mode for a browser like experience with timeline, console logs, etc.

```sh
yarn test:visual:ui
```

### Run a single component

The full suite takes around 20 minutes, so scope it to what you are working on.
Pass a component name to either command and only the specs guarding that
component run:

```sh
yarn test:visual CodeBlock          # run CodeBlock's visual tests
yarn test:visual:update CodeBlock   # update only CodeBlock's baselines
```

Names are case- and separator-insensitive, so `CodeBlock`, `codeblock` and
`code-block` are equivalent. You can also name:

| What you type | What runs |
| --- | --- |
| a component (`IconButton`) | every spec that declares `@covers src/components/IconButton` — including other components' specs that render it |
| a spec file name (`inputfield`) | that spec |
| a suite directory (`buttons`) | every spec in `tests/buttons/` |
| a 3+ character fragment (`card`) | every name containing it, listed back to you before the run |

Resolution is driven by the `@covers` directives at the top of each spec, the
same source of truth CI uses to scope its runs. To see every name you can use:

```sh
yarn test:visual names
```

An unknown name exits immediately rather than falling back to the full suite, so
a typo costs a second instead of 20 minutes.

### Run specific test files

Paths and Playwright flags still work, and can be mixed with names:

```sh
yarn test:visual tests/buttons/overview.spec.ts
yarn test:visual CodeBlock -g "hovered controls"
```

> [!NOTE]
> UI mode (`yarn test:visual:ui`) ignores name filters — use the search box in
> the UI instead.

### Show report

To review test reports as HTML run:

```sh
yarn test:visual:report
```

### Configuration

The Playwright configuration file contains default configuration values, which you can extend, modify or personalize.

For example, you can modify the default number of workers:

```sh
  ...

  workers: process.env.CI ? 4 : undefined,
```

### Migration to Chromatic

> [!NOTE]
> At time of writing, there aren't any test source files for Chromatic. Should assume that these are based on Storybook stories: available properties/parameters and tests are not curated.

Playwright tests can be easily migrated to Chromatic as currently (per the example provided), both leverage Storybook stories. Meaning that you can start with Playwright for local development and transition to Chromatic as collaboration or any requirements demand.

Here's a quick example of migration switch:

```ts
import { test, expect } from "@playwright/test"; 
import { test, expect } from "@chromatic-com/playwright"; 
```

## Visual regression tests in CI

The `visual-regression-tests.yml` workflow tests a static Storybook build, not the dev server. A story then loads a few bundled files, so each test is faster.

- When the diff needs the full suite, it runs in 4 parallel jobs, `visual-regression shard (1)` to `visual-regression shard (4)`. Each job runs one quarter of the tests (Playwright `--shard`). A scoped run uses one job.
- The `visual-regression` check passes when every job passed or no spec needed a run.
- The jobs cache the Playwright browser download. `playwright-browsers-cache.yml` saves this cache on `main`, so that every pull request can read it.

To run the tests against a static build on your machine (needs `python3`):

```sh
yarn storybook:build
VISUAL_STORYBOOK_DIR=.storybook/out npx playwright test
```

Screenshots depend on the operating system (see above), so compare them on Linux only.

## Skipping the CI run for a pull request

Maintainers can skip two advisory checks with a label when a diff cannot affect them, for
example a CI-only or config-only change:

| Label | Skips |
| --- | --- |
| `skip:visual-regression` | the `visual-regression` jobs (`visual-regression-tests.yml`) |
| `skip:storybook-preview` | the per-PR Vercel Storybook preview (`storybook-vercel.yml`) |

The check then reports **skipped**; removing the label runs it again. Good to know:

- The label applies to every later push. Remove it if the PR grows.
- Any label change, even an unrelated one, re-runs both workflows.
- "Re-run" in the Actions tab keeps the old labels. Toggle the label instead.
- Required checks cannot be skipped this way.

## Learn more

- [Test snapshots](https://playwright.dev/docs/test-snapshots)
- [Best practices](https://playwright.dev/docs/best-practices)
