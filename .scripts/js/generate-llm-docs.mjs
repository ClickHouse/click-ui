#!/usr/bin/env node

// Generates the docs for coding agents in docs/llm (and the top-level llms.txt)
// from the library source, then type-checks every example in them.
//
//   yarn generate:llm-docs                 write the docs, then type-check the examples
//   yarn generate:llm-docs --check         write nothing; fail if the docs on disk are stale
//   yarn generate:llm-docs --draft         write the docs even when curated.mjs is incomplete
//   yarn generate:llm-docs --examples-dir <dir>   where the extracted examples are written
//
// Sources: src/index.ts (what is public), the TypeScript types (props, parts,
// defaults), *.stories.tsx (family, example args), *.module.css (data
// attributes), node_modules/@ui-sdk/react/docs (data attributes and keyboard
// tables of the underlying parts), src/theme/styles/tokens-light.css (tokens)
// and .scripts/js/llm-docs/curated.mjs (purpose lines, examples, mistakes).

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import prettier from 'prettier';
import { analyze } from './llm-docs/analyze.mjs';
import { extractExamples, typecheckExamples } from './llm-docs/check-examples.mjs';
import { components as curatedComponents, families, setup } from './llm-docs/curated.mjs';
import {
  renderAssetNames,
  renderComponentPage,
  renderIndex,
  renderReadme,
  renderTokens,
  renderUtilities,
  slugOf,
} from './llm-docs/render.mjs';
import {
  exampleFromStory,
  readPackage,
  readSdkPage,
  readSdkPropNames,
  readSdkVersion,
  readStories,
  readTokens,
} from './llm-docs/sources.mjs';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DOCS_DIR = 'docs/llm';
const GENERATED_BY = '.scripts/js/generate-llm-docs.mjs';
const TOKENS_DIST_PATH = 'dist/esm/theme/styles';

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const draft = args.includes('--draft');
const examplesDirIndex = args.indexOf('--examples-dir');
const examplesDir = path.resolve(
  examplesDirIndex >= 0 && args[examplesDirIndex + 1]
    ? args[examplesDirIndex + 1]
    : path.join(os.tmpdir(), 'click-ui-llm-docs-examples')
);

const log = message => process.stdout.write(`${message}\n`);
const fail = message => {
  process.stderr.write(`${message}\n`);
  process.exitCode = 1;
};

const formatExample = async source => {
  const config = await prettier.resolveConfig(path.join(rootDir, 'src/index.ts'));
  return prettier.format(source, { ...config, parser: 'typescript' });
};

// The per-component entry (`@clickhouse/click-ui/Button`) exists when
// package.json has an export for the component's folder.
const subpathOf = (pkg, component) => {
  const match = component.sourceFile.match(/^src\/components\/([^/]+)\/[^/]+$/);
  const folder = match?.[1];
  return folder && pkg.exports?.[`./${folder}`] && folder === component.localName
    ? folder
    : undefined;
};

const build = async () => {
  const problems = [];
  const model = analyze(rootDir, {
    sdkPropNames: page => readSdkPropNames(rootDir, page),
  });
  const pkg = readPackage(rootDir);
  const sdkVersion = readSdkVersion(rootDir);
  const stories = readStories(rootDir);
  const tokens = readTokens(rootDir);
  const publicValues = new Set([
    ...model.components.map(c => c.name),
    ...model.utilities.map(u => u.name),
  ]);

  const names = new Set(model.components.map(c => c.name));
  for (const name of Object.keys(curatedComponents)) {
    if (!names.has(name)) {
      problems.push(
        `curated.mjs has an entry for "${name}", which is not a public component.`
      );
    }
  }

  const storyFor = component => {
    const own = stories.find(
      story =>
        story.component === component.localName ||
        path.basename(story.file) === `${component.localName}.stories.tsx`
    );
    if (own) {
      return { story: own, own: true };
    }
    const folder = path.dirname(path.join(rootDir, component.sourceFile));
    const sibling = stories.find(story => path.dirname(story.file) === folder);
    return { story: sibling, own: false };
  };

  const pageOf = name => `${slugOf(name)}.md`;
  const outputs = new Map();
  const entries = [];
  const exampleSources = { curated: 0, story: 0 };

  for (const component of model.components) {
    const curated = curatedComponents[component.name] ?? {};
    const { story, own } = storyFor(component);
    const family =
      families[component.name] ?? (story ? story.title.split('/')[0] : undefined);

    if (!curated.purpose) {
      problems.push(`${component.name}: add a one-line "purpose" to curated.mjs.`);
    }
    if (!family) {
      problems.push(`${component.name}: no story found; add its family to curated.mjs.`);
    }

    let example;
    if (curated.example) {
      example = { code: await formatExample(curated.example) };
      exampleSources.curated += 1;
    } else if (story && own) {
      const fromStory = exampleFromStory(story, component, publicValues);
      if (fromStory) {
        example = { ...fromStory, code: await formatExample(fromStory.code) };
        exampleSources.story += 1;
      }
    }
    if (!example) {
      problems.push(
        `${component.name}: no example could be built from its story args; add an "example" to curated.mjs.`
      );
      example = { code: '' };
    }

    const sdkPages = component.sdk
      .map(({ page, parts }) => readSdkPage(rootDir, page, parts))
      .filter(Boolean);

    const page = pageOf(component.name);
    outputs.set(
      `${DOCS_DIR}/components/${page}`,
      renderComponentPage({
        component,
        curated: { ...curated, purpose: curated.purpose ?? '' },
        example,
        family: family ?? 'Other',
        storyTitle: own ? story.title : undefined,
        subpath: subpathOf(pkg, component),
        sdkPages,
        sdkVersion,
        pageOf,
      })
    );
    entries.push({
      name: component.name,
      page,
      family: family ?? 'Other',
      purpose: curated.purpose ?? '',
    });
  }

  outputs.set(`${DOCS_DIR}/hooks-and-utilities.md`, renderUtilities(model));
  outputs.set(`${DOCS_DIR}/asset-names.md`, renderAssetNames(model));
  outputs.set(
    `${DOCS_DIR}/tokens.md`,
    renderTokens({ tokens, distPath: TOKENS_DIST_PATH })
  );
  outputs.set(
    `${DOCS_DIR}/README.md`,
    renderReadme({
      pkg,
      componentCount: model.components.length,
      generatedBy: GENERATED_BY,
    })
  );
  const setupExample = await formatExample(setup.example);
  const index = base =>
    renderIndex({
      pkg,
      entries,
      sdkVersion,
      base,
      generatedBy: GENERATED_BY,
      setupExample,
    });
  outputs.set(`${DOCS_DIR}/llms.txt`, index('./'));
  outputs.set('llms.txt', index(`./${DOCS_DIR}/`));

  // Every token named in the docs must exist in the generated token file.
  const tokenNames = new Set(tokens.groups.flatMap(group => group.tokens));
  for (const [file, content] of outputs) {
    for (const match of content.matchAll(
      /--click-[a-z0-9-]*[a-z0-9](?![a-z0-9-]*[*<…])/g
    )) {
      if (!tokenNames.has(match[0])) {
        problems.push(`${file}: token ${match[0]} does not exist in ${tokens.file}.`);
      }
    }
  }

  return { outputs, problems, model, exampleSources };
};

const writeOutputs = outputs => {
  const componentsDir = path.join(rootDir, DOCS_DIR, 'components');
  fs.mkdirSync(componentsDir, { recursive: true });
  // Remove pages of components that are no longer public.
  for (const file of fs.readdirSync(componentsDir)) {
    if (!outputs.has(`${DOCS_DIR}/components/${file}`)) {
      fs.rmSync(path.join(componentsDir, file));
    }
  }
  for (const [relativePath, content] of outputs) {
    fs.writeFileSync(path.join(rootDir, relativePath), content);
  }
};

const staleOutputs = outputs =>
  [...outputs].filter(([relativePath, content]) => {
    const file = path.join(rootDir, relativePath);
    return !fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content;
  });

const main = async () => {
  const { outputs, problems, model, exampleSources } = await build();

  if (problems.length > 0) {
    fail(`Cannot generate the docs:\n${problems.map(p => `  - ${p}`).join('\n')}`);
    if (!draft) {
      return;
    }
  }

  if (checkOnly) {
    const stale = staleOutputs(outputs);
    if (stale.length > 0) {
      fail(
        `Stale docs (run yarn generate:llm-docs):\n${stale.map(([file]) => `  - ${file}`).join('\n')}`
      );
    }
  } else {
    writeOutputs(outputs);
  }

  const examples = extractExamples(outputs);
  const result = typecheckExamples({
    rootDir,
    outDir: examplesDir,
    examples,
    compilerOptions: model.compilerOptions,
  });

  log(
    `${model.components.length} component pages (${exampleSources.story} examples from story args, ${exampleSources.curated} from curated.mjs), ${outputs.size} files ${checkOnly ? 'checked' : 'written'}.`
  );
  log(
    `${result.checked} tsx examples type-checked in ${examplesDir}: ${result.failures.length} failed.`
  );
  for (const { example, messages } of result.failures) {
    fail(
      `  ${example.source} (example ${example.index}, ${example.id}.tsx)\n${messages.map(m => `    ${m}`).join('\n')}`
    );
  }
};

await main();
