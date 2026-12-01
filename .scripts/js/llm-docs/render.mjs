// Turns the analysed model into Markdown. Pure functions: data in, text out.

import { derivedMistakes, familyOrder, setup } from './curated.mjs';

const PACKAGE = '@clickhouse/click-ui';

export const slugOf = name =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();

const code = text => {
  const value = String(text);
  const fence = value.includes('`') ? '``' : '`';
  const pad = value.startsWith('`') || value.endsWith('`') ? ' ' : '';
  return `${fence}${pad}${value}${pad}${fence}`;
};

const cell = text => String(text).replace(/\|/g, '\\|').replace(/\n/g, ' ');

const table = (headers, rows) => [
  `| ${headers.join(' | ')} |`,
  `| ${headers.map(() => '---').join(' | ')} |`,
  ...rows.map(row => `| ${row.map(cell).join(' | ')} |`),
];

const sentence = text => (/[.!?:]$/.test(text) ? text : `${text}.`);

const propDescription = prop => {
  const notes = [];
  if (prop.deprecated !== undefined) {
    notes.push(
      `**Deprecated.**${prop.deprecated ? ` ${sentence(prop.deprecated)}` : ''}`
    );
  }
  if (prop.noEffect && !/no effect/i.test(prop.deprecated ?? '')) {
    notes.push('**No effect.**');
  }
  if (prop.description) {
    notes.push(sentence(prop.description));
  }
  if (prop.partial) {
    notes.push('Only in some prop combinations.');
  }
  if (prop.origin === 'ui-sdk') {
    notes.push('Inherited from the UI SDK part.');
  } else if (prop.origin === 'native') {
    notes.push('Native attribute.');
  } else if (prop.origin === 'dependency') {
    notes.push('Inherited from a dependency.');
  }
  return notes.join(' ');
};

const propsTable = props =>
  table(
    ['Prop', 'Type', 'Required', 'Default', 'Description'],
    props.map(prop => [
      code(prop.name),
      code(prop.type),
      prop.required ? 'yes' : 'no',
      prop.default === undefined ? '' : code(prop.default),
      propDescription(prop),
    ])
  );

const nativeNote = described => {
  if (!described.inheritsNative) {
    return described.forwardsRef && described.element
      ? [`\`ref\` points at \`${described.element}\`.`]
      : [];
  }
  const element = described.element ? code(described.element) : 'the root element';
  const lines = [
    `Also accepts the native attributes of ${element} (\`className\`, \`id\`, \`style\`, \`aria-*\`, \`data-*\`, event handlers).`,
  ];
  if (described.forwardsRef && described.element) {
    lines.push(`\`ref\` points at ${element}.`);
  }
  return [lines.join(' ')];
};

const propsSection = described => {
  if (described.props.length === 0) {
    return ['No props declared by Click UI.', '', ...nativeNote(described)];
  }
  return [...propsTable(described.props), '', ...nativeNote(described)];
};

const attributeText = attribute =>
  attribute.values.length > 0
    ? `${code(attribute.name)} (${attribute.values.map(code).join(', ')})`
    : code(attribute.name);

const dataAttributesSection = (component, sdkPages) => {
  const lines = [];
  if (component.styledAttributes.length > 0) {
    lines.push(
      `Click UI's own styles select on these attributes (${component.cssFiles.map(code).join(', ')}), so they are present on the rendered elements:`,
      '',
      ...component.styledAttributes.map(attribute => `- ${attributeText(attribute)}`),
      ''
    );
  }
  const sdkParts = sdkPages.flatMap(page =>
    page.parts.map(part => ({ ...part, page: page.page }))
  );
  if (sdkParts.length > 0) {
    lines.push(
      'Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):',
      '',
      ...table(
        ['UI SDK part', 'Slot selector', 'State attributes'],
        sdkParts.map(part => [
          code(part.part),
          part.slot ? code(part.slot) : '',
          part.attributes.map(attributeText).join(', ') || 'none',
        ])
      ),
      ''
    );
  }
  if (lines.length === 0) {
    lines.push('No state data attributes.', '');
  }
  if (component.testIds.length > 0) {
    lines.push(
      `${code('data-testid')} values set by the component: ${component.testIds.map(code).join(', ')}.`,
      ''
    );
  }
  return lines;
};

const accessibilitySection = (component, sdkPages, curated) => {
  const lines = [];
  for (const page of sdkPages) {
    if (page.keyboard.length > 0) {
      lines.push(
        `Keyboard, from the UI SDK ${code(page.page)} behaviour:`,
        '',
        ...table(
          ['Key', 'Does'],
          page.keyboard.map(row => [row.key, row.does])
        ),
        ''
      );
    }
    if (page.keyboardNotes.length > 0) {
      lines.push(
        `Keyboard, from the tested behaviour of the UI SDK ${code(page.page)} behaviour:`,
        '',
        ...page.keyboardNotes.map(note => `- ${note}`),
        ''
      );
    }
    lines.push(
      `Full accessibility notes and the tested behaviour list: ${code(page.file)}.`,
      ''
    );
  }
  for (const note of curated.accessibility ?? []) {
    lines.push(`- ${note}`);
  }
  if ((curated.accessibility ?? []).length > 0) {
    lines.push('');
  }
  if (lines.length === 0) {
    lines.push(
      component.element
        ? `No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (${code(component.element)}).`
        : 'No UI SDK behaviour underneath and no keyboard behaviour of its own.',
      ''
    );
  }
  return lines;
};

export const renderComponentPage = ({
  component,
  curated,
  example,
  family,
  storyTitle,
  subpath,
  sdkPages,
  sdkVersion,
  pageOf,
}) => {
  const lines = [`# ${component.name}`, '', `> ${curated.purpose}`, ''];

  if (component.deprecated !== undefined) {
    lines.push(`**Deprecated.** ${sentence(component.deprecated)}`, '');
  }

  lines.push(`- Import: ${code(`import { ${component.name} } from '${PACKAGE}';`)}`);
  if (subpath) {
    lines.push(`- Per-component entry: ${code(`${PACKAGE}/${subpath}`)}`);
  }
  lines.push(
    `- Family: ${family}${storyTitle ? ` (Storybook ${code(storyTitle)})` : ''}`,
    `- Source: ${code(component.sourceFile)}`
  );
  if (sdkPages.length > 0) {
    lines.push(
      `- Built on UI SDK ${sdkVersion}: ${sdkPages.map(page => code(`@ui-sdk/react/${page.page}`)).join(', ')}`
    );
  }
  if (component.uses.length > 0) {
    lines.push(
      `- Renders these Click UI components: ${component.uses
        .map(name => `[${name}](./${pageOf(name)})`)
        .join(', ')}`
    );
  }
  lines.push('');

  lines.push('## Usage', '', '```tsx', example.code.trimEnd(), '```', '');
  if (example.story) {
    lines.push(`Example built from the ${code(example.story)} story args.`, '');
  }
  for (const note of curated.usage ?? []) {
    lines.push(note, '');
  }

  lines.push('## Props', '', ...propsSection(component), '');

  if (component.parts.length > 0) {
    lines.push(
      '## Parts',
      '',
      `Render the parts inside ${code(`<${component.name}>`)}.`,
      ''
    );
    for (const part of component.parts) {
      lines.push(`### ${part.name}`, '');
      if (part.description) {
        lines.push(sentence(part.description), '');
      }
      lines.push(...propsSection(part), '');
    }
  }

  if (component.types.length > 0) {
    lines.push(
      '## Types',
      '',
      'Types the props above refer to, as declared in the source:',
      '',
      '```ts',
      component.types.map(type => type.text).join('\n\n'),
      '```',
      ''
    );
  }

  lines.push('## Data attributes', '', ...dataAttributesSection(component, sdkPages));
  lines.push(
    '## Keyboard and accessibility',
    '',
    ...accessibilitySection(component, sdkPages, curated)
  );

  const mistakes = [...derivedMistakes(component), ...(curated.mistakes ?? [])];
  if (mistakes.length > 0) {
    lines.push('## Common mistakes', '', ...mistakes.map(mistake => `- ${mistake}`), '');
  }

  return `${lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trimEnd()}\n`;
};

export const renderUtilities = ({ utilities, typeNames }) => {
  const lines = [
    '# Hooks, functions and types',
    '',
    `> Everything ${code(PACKAGE)} exports that is not a component.`,
    '',
    `Import from ${code(PACKAGE)}.`,
    '',
  ];
  const groups = [
    ['Hooks', 'hook'],
    ['Functions', 'function'],
    ['Constants', 'constant'],
  ];
  for (const [title, kind] of groups) {
    const items = utilities.filter(utility => utility.kind === kind);
    if (items.length === 0) {
      continue;
    }
    lines.push(`## ${title}`, '');
    for (const item of items) {
      const signature =
        item.signature.length > 200 ? `${item.signature.slice(0, 200)}…` : item.signature;
      lines.push(
        `### ${item.name}`,
        '',
        '```ts',
        `${item.name}: ${signature}`,
        ...item.types.flatMap(type => ['', type.text]),
        '```',
        ''
      );
      if (item.deprecated !== undefined) {
        lines.push(`**Deprecated.** ${sentence(item.deprecated)}`, '');
      }
      if (item.description) {
        lines.push(sentence(item.description), '');
      }
    }
  }
  lines.push(
    '## Exported types',
    '',
    `Import with ${code(`import type { … } from '${PACKAGE}';`)}.`,
    '',
    typeNames.map(code).join(', '),
    ''
  );
  return `${lines.join('\n').trimEnd()}\n`;
};

export const renderTokens = ({ tokens, distPath }) => {
  const globals = tokens.groups.find(group => group.group === 'global')?.tokens ?? [];
  const lines = [
    '# Design tokens',
    '',
    '> Click UI design tokens are CSS custom properties named `--click-*`. Use them for every color, space, radius, font and shadow in custom CSS.',
    '',
    `- ${tokens.total} tokens per theme. The light and dark themes define the same names with different values.`,
    '- `ClickUIProvider` loads both themes; nothing has to be imported. The active theme is the `data-cui-theme` attribute on `<html>` (`light` or `dark`).',
    `- Full list with values, in an installed package: ${code(`node_modules/${PACKAGE}/${distPath}/tokens-light.css`)} and ${code('tokens-dark.css')} next to it. Search that file for the name you need; do not guess names.`,
    `- In this repository: ${code(tokens.file)} (generated from the Figma export, never edited by hand).`,
    '- Names follow `--click-<component>-<part…>-<property>-<state>`, for example `--click-button-basic-color-primary-background-hover`.',
    '',
    '## Usage',
    '',
    '```css',
    '.panel {',
    '  color: var(--click-global-color-text-default);',
    '  background: var(--click-global-color-background-default);',
    '  border: 1px solid var(--click-global-color-stroke-default);',
    '}',
    '```',
    '',
    '## Global tokens',
    '',
    'Page-level colors that are not tied to one component:',
    '',
    ...globals.map(name => `- ${code(name)}`),
    '',
    '## Token groups',
    '',
    'The third segment of the name is the group. Count of tokens per group:',
    '',
    ...table(
      ['Prefix', 'Tokens'],
      tokens.groups.map(group => [
        code(`--click-${group.group}-*`),
        String(group.tokens.length),
      ])
    ),
    '',
  ];
  return `${lines.join('\n').trimEnd()}\n`;
};

const ASSET_USAGE = {
  IconName:
    'Icons: `<Icon name="…" />`, and the `icon`, `iconLeft` and `iconRight` props of other components.',
  LogoName: 'Logos: `<Logo name="…" />`. `Icon` accepts these names too.',
  FlagName: 'Flags: `<Flags name="…" />`. `Icon` accepts these names too.',
};

export const renderAssetNames = ({ assetNames }) => {
  const lines = [
    '# Icon, logo and flag names',
    '',
    `> Every name the ${code('IconName')}, ${code('LogoName')} and ${code('FlagName')} types of ${code(PACKAGE)} accept. A name that is not listed is a type error.`,
    '',
  ];
  for (const { type, values } of assetNames) {
    lines.push(
      `## ${type}`,
      '',
      `${values.length} names. ${ASSET_USAGE[type]}`,
      '',
      values.map(code).join(', '),
      ''
    );
  }
  return `${lines.join('\n').trimEnd()}\n`;
};

// `base` is the path from the index file to the docs folder: './' for
// docs/llm/llms.txt and './docs/llm/' for the top-level copy.
export const renderIndex = ({
  pkg,
  entries,
  sdkVersion,
  base,
  generatedBy,
  setupExample,
}) => {
  const lines = [
    '# Click UI',
    '',
    `> ${setup.summary}`,
    '',
    `This file is the index a coding agent reads before using ${code(PACKAGE)} ${pkg.version}. It is generated from the library source by ${code(generatedBy)}; every component page is built from the TypeScript types, stories and styles of this release, and every ${code('tsx')} example is type-checked against them. Read the pages of the components you use.`,
    '',
    '## Requirements',
    '',
    ...setup.requirements({ pkg, sdkVersion }).map(item => `- ${item}`),
    '',
    '## Setup',
    '',
    '```sh',
    `npm install ${PACKAGE}`,
    '```',
    '',
    '```tsx',
    setupExample.trimEnd(),
    '```',
    '',
    // `{base}` in a note is the path from this index to the docs folder.
    ...setup.notes.map(item => `- ${item.replaceAll('{base}', base)}`),
    '',
    '## Theming and design tokens',
    '',
    ...setup.theming.map(item => `- ${item}`),
    `- [Design tokens](${base}tokens.md): where the token files are, the global tokens, and the token groups.`,
    '',
    '## Rules',
    '',
    ...setup.rules.map(item => `- ${item}`),
    '',
    '## Common mistakes',
    '',
    ...setup.mistakes.map(item => `- ${item}`),
    '',
    '## Components',
    '',
  ];

  const families = [...new Set(entries.map(entry => entry.family))].sort((a, b) => {
    const rank = family =>
      familyOrder.includes(family) ? familyOrder.indexOf(family) : familyOrder.length;
    return rank(a) - rank(b) || a.localeCompare(b);
  });
  for (const family of families) {
    lines.push(`### ${family}`, '');
    for (const entry of entries.filter(e => e.family === family)) {
      lines.push(`- [${entry.name}](${base}components/${entry.page}): ${entry.purpose}`);
    }
    lines.push('');
  }

  lines.push(
    '## Icons, hooks and types',
    '',
    `- [Icon, logo and flag names](${base}asset-names.md): every valid ${code('name')} for ${code('Icon')}, ${code('Logo')} and ${code('Flags')}, and for the icon props of other components.`,
    `- [Hooks, functions and types](${base}hooks-and-utilities.md): signatures of every non-component export, such as \`useToast\`, \`createToast\` and \`useCUITheme\`.`,
    '',
    '## Optional',
    '',
    ...setup.optional({ sdkVersion }).map(item => `- ${item}`),
    ''
  );
  return `${lines.join('\n').trimEnd()}\n`;
};

export const renderReadme = ({ pkg, componentCount, generatedBy }) => {
  const lines = [
    '# Click UI docs for coding agents',
    '',
    `This folder is generated by ${code(generatedBy)} (\`yarn generate:llm-docs\`) and ships in the npm package at ${code(`node_modules/${PACKAGE}/docs/llm/`)}. Do not edit it by hand; change the source, the stories or ${code('.scripts/js/llm-docs/curated.mjs')} and run the generator.`,
    '',
    `- ${code('llms.txt')}: the index an agent reads first.`,
    `- ${code('components/*.md')}: one page per public component (${componentCount} in ${pkg.version}).`,
    `- ${code('asset-names.md')}: every icon, logo and flag name.`,
    `- ${code('hooks-and-utilities.md')}: hooks, functions and exported type names.`,
    `- ${code('tokens.md')}: design tokens.`,
    '',
    '## Add this to your AGENTS.md',
    '',
    'Paste this section into the `AGENTS.md` (or `CLAUDE.md`) of an app that uses Click UI:',
    '',
    '```md',
    ...setup.consumerAgentsSnippet,
    '```',
    '',
    '## How the docs are built',
    '',
    ...setup.howBuilt.map(item => `- ${item}`),
    '',
  ];
  return `${lines.join('\n').trimEnd()}\n`;
};
