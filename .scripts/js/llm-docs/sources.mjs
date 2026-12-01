// Readers for the non-TypeScript sources the docs are built from: Storybook
// stories (family and a usage example), the UI SDK docs that ship in
// node_modules (data attributes and keyboard tables), the generated token CSS
// and package.json.

import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const walk = (dir, test, found = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, test, found);
    } else if (test(entry.name)) {
      found.push(full);
    }
  }
  return found;
};

const propertyOf = (objectLiteral, name) =>
  objectLiteral?.properties.find(
    p => ts.isPropertyAssignment(p) && p.name.getText() === name
  )?.initializer;

const unwrap = node => {
  let current = node;
  while (
    current &&
    (ts.isAsExpression(current) ||
      ts.isSatisfiesExpression(current) ||
      ts.isParenthesizedExpression(current))
  ) {
    current = current.expression;
  }
  return current;
};

const isFunctionLike = node =>
  ts.isArrowFunction(node) || ts.isFunctionExpression(node) || ts.isCallExpression(node);

// Identifiers an expression reads from outside itself. Returns undefined when
// the expression holds a function or a call, which a static example cannot copy.
const freeIdentifiers = expression => {
  const names = new Set();
  let supported = true;
  const visit = node => {
    if (isFunctionLike(node)) {
      supported = false;
      return;
    }
    if (ts.isIdentifier(node)) {
      const parent = node.parent;
      const isName =
        (ts.isPropertyAccessExpression(parent) && parent.name === node) ||
        (ts.isPropertyAssignment(parent) && parent.name === node) ||
        (ts.isJsxAttribute(parent) && parent.name === node);
      const isIntrinsicTag =
        (ts.isJsxOpeningElement(parent) ||
          ts.isJsxClosingElement(parent) ||
          ts.isJsxSelfClosingElement(parent)) &&
        /^[a-z]/.test(node.text);
      if (!isName && !isIntrinsicTag && node.text !== 'undefined') {
        names.add(node.text);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(expression);
  return supported ? names : undefined;
};

const readStoryFile = file => {
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  const objects = new Map();
  const exportedNames = [];
  let defaultExport;

  for (const statement of source.statements) {
    if (ts.isVariableStatement(statement)) {
      const exported = statement.modifiers?.some(
        m => m.kind === ts.SyntaxKind.ExportKeyword
      );
      for (const declaration of statement.declarationList.declarations) {
        const initializer = unwrap(declaration.initializer);
        if (ts.isIdentifier(declaration.name) && initializer) {
          if (ts.isObjectLiteralExpression(initializer)) {
            objects.set(declaration.name.text, initializer);
          }
          if (exported) {
            exportedNames.push(declaration.name.text);
          }
        }
      }
    } else if (ts.isExportAssignment(statement)) {
      defaultExport = unwrap(statement.expression);
    }
  }

  const meta =
    defaultExport && ts.isIdentifier(defaultExport)
      ? objects.get(defaultExport.text)
      : defaultExport && ts.isObjectLiteralExpression(defaultExport)
        ? defaultExport
        : undefined;
  if (!meta) {
    return undefined;
  }

  const component = propertyOf(meta, 'component');
  const title = propertyOf(meta, 'title');
  const stories = exportedNames
    .filter(name => objects.has(name))
    .map(name => {
      const story = objects.get(name);
      const args = unwrap(propertyOf(story, 'args'));
      return {
        name,
        args: args && ts.isObjectLiteralExpression(args) ? args : undefined,
        hasRender: Boolean(propertyOf(story, 'render')),
      };
    });

  const metaArgs = unwrap(propertyOf(meta, 'args'));
  return {
    file,
    component: component && ts.isIdentifier(component) ? component.text : undefined,
    title: title && ts.isStringLiteralLike(title) ? title.text : undefined,
    metaArgs: metaArgs && ts.isObjectLiteralExpression(metaArgs) ? metaArgs : undefined,
    stories,
  };
};

export const readStories = rootDir => {
  const files = walk(path.join(rootDir, 'src'), name => name.endsWith('.stories.tsx'));
  return files
    .sort()
    .map(readStoryFile)
    .filter(story => story && story.title);
};

const jsxAttribute = (name, node) => {
  if (ts.isStringLiteralLike(node)) {
    return /["\n{}<>]/.test(node.text)
      ? `${name}={${JSON.stringify(node.text)}}`
      : `${name}="${node.text}"`;
  }
  if (node.kind === ts.SyntaxKind.TrueKeyword) {
    return name;
  }
  return `${name}={${node.getText()}}`;
};

// Builds a usage example from the args of a story's `Playground` (or first
// args-only) story. Returns undefined when the story renders through `render`
// or an arg cannot be copied into a static example.
export const exampleFromStory = (story, component, publicValues) => {
  const candidates = [
    story.stories.find(s => s.name === 'Playground'),
    ...story.stories,
  ].filter(Boolean);
  const chosen = candidates.find(s => s.args && !s.hasRender);
  if (!chosen) {
    return undefined;
  }

  const propByName = new Map(component.props.map(p => [p.name, p]));
  const merged = new Map();
  for (const literal of [story.metaArgs, chosen.args]) {
    for (const property of literal?.properties ?? []) {
      if (ts.isPropertyAssignment(property)) {
        merged.set(property.name.getText(), property.initializer);
      } else {
        // Spread or shorthand args refer to story-local values.
        return undefined;
      }
    }
  }

  const imports = new Set([component.name]);
  const attributes = [];
  let children;

  for (const [name, initializer] of merged) {
    const node = unwrap(initializer);
    const prop = propByName.get(name);
    const isFalse = node.kind === ts.SyntaxKind.FalseKeyword;
    const isEmptyString = ts.isStringLiteralLike(node) && node.text === '';
    const isUndefined = ts.isIdentifier(node) && node.text === 'undefined';
    const isDefault = prop?.default !== undefined && prop.default === node.getText();
    if (!prop?.required && (isFalse || isEmptyString || isUndefined || isDefault)) {
      continue;
    }
    const free = freeIdentifiers(node);
    if (!free || [...free].some(id => !publicValues.has(id))) {
      if (prop?.required) {
        return undefined;
      }
      continue;
    }
    free.forEach(id => imports.add(id));
    if (name === 'children') {
      const isPlainText = ts.isStringLiteralLike(node) && !/[{}<>\n]/.test(node.text);
      children = isPlainText
        ? node.text
        : `{${ts.isStringLiteralLike(node) ? JSON.stringify(node.text) : node.getText()}}`;
    } else {
      attributes.push(jsxAttribute(name, node));
    }
  }

  const missing = component.props.filter(
    p =>
      p.required &&
      !merged.has(p.name) &&
      !(p.name === 'children' && children !== undefined)
  );
  if (missing.length > 0) {
    return undefined;
  }

  const open = [component.name, ...attributes].join(' ');
  const jsx =
    children === undefined ? `<${open} />` : `<${open}>${children}</${component.name}>`;
  const code = [
    `import { ${[...imports].sort().join(', ')} } from '@clickhouse/click-ui';`,
    '',
    `export const Example = () => ${jsx};`,
    '',
  ].join('\n');

  return { code, story: chosen.name };
};

const MAX_KEYBOARD_NOTES = 10;

const sectionsOf = (markdown, marker) => {
  const sections = new Map();
  let current;
  for (const line of markdown.split('\n')) {
    if (line.startsWith(marker)) {
      current = line.slice(marker.length).trim();
      sections.set(current, []);
    } else if (current !== undefined) {
      sections.get(current).push(line);
    }
  }
  return new Map([...sections].map(([name, lines]) => [name, lines.join('\n')]));
};

// Reads the data attributes and the keyboard table of one UI SDK component
// page. Only attribute names, their values and the key table are taken; the
// page itself stays the reference for everything else.
export const readSdkPage = (rootDir, page, partNames) => {
  const relative = `node_modules/@ui-sdk/react/docs/components/${page}.md`;
  const file = path.join(rootDir, relative);
  if (!fs.existsSync(file)) {
    return undefined;
  }
  const markdown = fs.readFileSync(file, 'utf8');
  const top = sectionsOf(markdown, '## ');

  const parts = [];
  const attributeSections = sectionsOf(top.get('Data Attributes') ?? '', '### ');
  for (const [partName, body] of attributeSections) {
    if (!partNames.includes(partName)) {
      continue;
    }
    const slot = body.match(/`(\[data-slot="[^"]+"\])`/)?.[1];
    const attributes = [
      ...body.matchAll(/^- `(data-[a-z0-9-]+)`(?: \(([^)]*)\))?/gm),
    ].map(match => ({
      name: match[1],
      values: match[2] ? [...match[2].matchAll(/`([^`]+)`/g)].map(v => v[1]) : [],
    }));
    parts.push({ part: partName, slot, attributes });
  }

  const keyboardBody =
    sectionsOf(top.get('Accessibility') ?? '', '### ').get('Keyboard') ?? '';
  const keyboard = keyboardBody
    .split('\n')
    .filter(line => line.startsWith('|'))
    .slice(2)
    .map(line =>
      line
        .split('|')
        .slice(1, -1)
        .map(cell => cell.trim())
    )
    .filter(cells => cells.length === 2)
    .map(([key, does]) => ({ key, does }));

  // Pages without a key table list their keyboard behaviour as tested lines.
  const keyboardNotes = [];
  if (keyboard.length === 0) {
    let inKeyboardGroup = false;
    for (const line of (top.get('Accessibility') ?? '').split('\n')) {
      const trimmed = line.trim();
      if (/^\*\*.+\*\*$/.test(trimmed)) {
        inKeyboardGroup = trimmed.startsWith('**Keyboard');
      } else if (inKeyboardGroup && trimmed.startsWith('- ')) {
        keyboardNotes.push(trimmed.slice(2));
      }
    }
  }

  return {
    page,
    file: relative,
    parts,
    keyboard,
    keyboardNotes: keyboardNotes.slice(0, MAX_KEYBOARD_NOTES),
  };
};

// Prop names listed in the API reference of a UI SDK component page.
export const readSdkPropNames = (rootDir, page) => {
  const file = path.join(
    rootDir,
    `node_modules/@ui-sdk/react/docs/components/${page}.md`
  );
  if (!fs.existsSync(file)) {
    return new Set();
  }
  const reference =
    sectionsOf(fs.readFileSync(file, 'utf8'), '## ').get('API Reference') ?? '';
  const beforeState = reference.split('\n### State')[0];
  return new Set(
    [...beforeState.matchAll(/^- `([A-Za-z]+)\??` \(/gm)].map(match => match[1])
  );
};

export const readSdkVersion = rootDir =>
  JSON.parse(
    fs.readFileSync(path.join(rootDir, 'node_modules/@ui-sdk/react/package.json'), 'utf8')
  ).version;

// Token names come from the generated light theme; the file is read, never written.
export const readTokens = rootDir => {
  const relative = 'src/theme/styles/tokens-light.css';
  const css = fs.readFileSync(path.join(rootDir, relative), 'utf8');
  const names = [...css.matchAll(/^\s*(--click-[a-z0-9-]+)\s*:/gm)].map(m => m[1]);
  const groups = new Map();
  for (const name of names) {
    const group = name.split('-')[3];
    groups.set(group, [...(groups.get(group) ?? []), name]);
  }
  return {
    file: relative,
    total: names.length,
    groups: [...groups.entries()]
      .map(([group, tokens]) => ({ group, tokens }))
      .sort((a, b) => a.group.localeCompare(b.group)),
  };
};

export const readPackage = rootDir =>
  JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
