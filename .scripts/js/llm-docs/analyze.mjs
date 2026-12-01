// Reads the public API of click-ui with the TypeScript compiler API and returns
// a plain-data model that render.mjs turns into Markdown. Nothing here is
// hand-maintained: props, defaults, parts, data attributes and story metadata
// are all read from the source files.

import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

// Props inherited from a UI SDK part that are worth a table row even though
// click-ui does not declare them itself. UI SDK's type files inline the DOM
// attributes, so a prop also has to be in the API reference of the UI SDK page
// (see `sdkPropNames`) to count as a UI SDK prop.
const IMPORTANT_INHERITED = new Set([
  'open',
  'defaultOpen',
  'onOpenChange',
  'value',
  'defaultValue',
  'onValueChange',
  'checked',
  'defaultChecked',
  'onCheckedChange',
  'disabled',
  'required',
  'readOnly',
  'name',
  'modal',
  'orientation',
  'side',
  'align',
  'sideOffset',
  'alignOffset',
]);

// Native attributes worth a row, by the element the component renders.
const NATIVE_BY_ELEMENT = [
  {
    test: /^HTML(Input|TextArea|Select)Element$/,
    names: [
      'value',
      'defaultValue',
      'disabled',
      'required',
      'readOnly',
      'name',
      'placeholder',
      'onChange',
    ],
  },
  { test: /^HTMLButtonElement$/, names: ['disabled'] },
  { test: /^HTMLAnchorElement$/, names: ['href', 'target'] },
];

const isImportantNative = (element, name) =>
  NATIVE_BY_ELEMENT.some(
    group => group.test.test(element ?? '') && group.names.includes(name)
  );

const PASS_THROUGH_NAMES = new Set([
  'className',
  'style',
  'id',
  'children',
  'ref',
  'key',
]);

const MAX_EXPANDED_UNION = 12;
const MAX_TYPE_LENGTH = 160;

const TYPE_FORMAT =
  ts.TypeFormatFlags.NoTruncation |
  ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope |
  ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType;

const oneLine = text => text.replace(/\s+/g, ' ').trim();

export const createProgram = rootDir => {
  const configPath = path.join(rootDir, 'tsconfig.json');
  const parsed = ts.getParsedCommandLineOfConfigFile(
    configPath,
    {},
    {
      ...ts.sys,
      onUnRecoverableConfigFileDiagnostic: diagnostic => {
        throw new Error(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));
      },
    }
  );
  const rootNames = [
    path.join(rootDir, 'src/index.ts'),
    path.join(rootDir, 'src/vite-env.d.ts'),
  ];
  return {
    program: ts.createProgram({ rootNames, options: parsed.options }),
    options: parsed.options,
  };
};

const isInRepoSource = (rootDir, fileName) =>
  fileName.startsWith(path.join(rootDir, 'src') + path.sep);

const declarationOrigin = (rootDir, symbol) => {
  const files = (symbol.declarations ?? []).map(d => d.getSourceFile().fileName);
  if (files.some(file => isInRepoSource(rootDir, file))) {
    return 'click-ui';
  }
  if (files.some(file => file.includes('@ui-sdk'))) {
    return 'ui-sdk';
  }
  if (files.some(file => file.includes(`@types${path.sep}react`))) {
    return 'native';
  }
  return 'dependency';
};

const docOf = (checker, symbol) =>
  oneLine(ts.displayPartsToString(symbol.getDocumentationComment(checker)));

const tagText = (symbol, tagName) => {
  const tag = symbol.getJsDocTags().find(t => t.name === tagName);
  if (!tag) {
    return undefined;
  }
  return oneLine(ts.displayPartsToString(tag.text ?? [])) || '';
};

const stripUndefined = text =>
  text
    .split(' | ')
    .filter(part => part !== 'undefined')
    .join(' | ');

// Literal members of a type node in the order the source declares them,
// following type aliases. Returns undefined when the node is anything else.
const literalsInSourceOrder = (checker, node, depth = 0) => {
  if (!node || depth > 5) {
    return undefined;
  }
  if (ts.isParenthesizedTypeNode(node)) {
    return literalsInSourceOrder(checker, node.type, depth + 1);
  }
  if (ts.isLiteralTypeNode(node)) {
    if (ts.isStringLiteral(node.literal)) {
      return [`'${node.literal.text}'`];
    }
    return [node.literal.getText()];
  }
  if (node.kind === ts.SyntaxKind.BooleanKeyword) {
    return ['boolean'];
  }
  if (node.kind === ts.SyntaxKind.UndefinedKeyword) {
    return [];
  }
  if (ts.isUnionTypeNode(node)) {
    const all = [];
    for (const member of node.types) {
      const literals = literalsInSourceOrder(checker, member, depth + 1);
      if (!literals) {
        return undefined;
      }
      all.push(...literals);
    }
    return all;
  }
  if (ts.isTypeReferenceNode(node) && !node.typeArguments) {
    let symbol = checker.getSymbolAtLocation(node.typeName);
    if (symbol && symbol.flags & ts.SymbolFlags.Alias) {
      symbol = checker.getAliasedSymbol(symbol);
    }
    const declaration = symbol?.declarations?.find(ts.isTypeAliasDeclaration);
    return declaration
      ? literalsInSourceOrder(checker, declaration.type, depth + 1)
      : undefined;
  }
  return undefined;
};

const printType = (checker, rootDir, symbol, type) => {
  const members = type.isUnion() ? type.types : [type];
  const defined = members.filter(m => !(m.flags & ts.TypeFlags.Undefined));
  const typedDeclaration = symbol.declarations?.find(
    d => (ts.isPropertySignature(d) || ts.isPropertyDeclaration(d)) && d.type
  );
  const allLiterals =
    defined.length > 0 &&
    defined.every(
      m =>
        m.isStringLiteral() ||
        m.isNumberLiteral() ||
        m.flags & ts.TypeFlags.BooleanLiteral
    );
  if (allLiterals && defined.length <= MAX_EXPANDED_UNION) {
    const printed = defined.map(m => checker.typeToString(m, undefined, TYPE_FORMAT));
    const hasBoolean = printed.includes('true') && printed.includes('false');
    const parts = hasBoolean
      ? ['boolean', ...printed.filter(p => p !== 'true' && p !== 'false')]
      : printed;
    const declared = [
      ...new Set(literalsInSourceOrder(checker, typedDeclaration?.type) ?? []),
    ];
    const sameSet =
      declared.length === parts.length && parts.every(part => declared.includes(part));
    return (sameSet ? declared : [...parts].sort()).join(' | ');
  }

  // Use the text the source declares, unless a union of prop shapes declares
  // the prop more than once with different types.
  const declaredTexts = new Set(
    (symbol.declarations ?? [])
      .filter(
        d =>
          (ts.isPropertySignature(d) || ts.isPropertyDeclaration(d)) &&
          d.type &&
          isInRepoSource(rootDir, d.getSourceFile().fileName)
      )
      .map(d => oneLine(d.type.getText()))
      .filter(text => text !== 'never')
  );
  if (declaredTexts.size === 1) {
    return [...declaredTexts][0];
  }

  const text = stripUndefined(checker.typeToString(type, undefined, TYPE_FORMAT));
  return text.length > MAX_TYPE_LENGTH ? `${text.slice(0, MAX_TYPE_LENGTH)}…` : text;
};

const MAX_TYPE_TEXT = 1500;

// The values of a union of string literals, sorted; undefined for anything else.
const literalValues = type => {
  const members = type.isUnion() ? type.types : [type];
  return members.length > 0 && members.every(member => member.isStringLiteral())
    ? members.map(member => member.value).sort()
    : undefined;
};

// Collects the click-ui interfaces and type aliases a type node refers to, so
// a page can show what `TableRowType` or `SelectOptionListItem` looks like.
const collectReferencedTypes = (context, node, into, depth = 0) => {
  const { checker, rootDir } = context;
  const visit = current => {
    if (ts.isTypeReferenceNode(current)) {
      let symbol = checker.getSymbolAtLocation(current.typeName);
      if (symbol && symbol.flags & ts.SymbolFlags.Alias) {
        symbol = checker.getAliasedSymbol(symbol);
      }
      const declaration = symbol?.declarations?.find(
        d => ts.isInterfaceDeclaration(d) || ts.isTypeAliasDeclaration(d)
      );
      if (
        declaration &&
        isInRepoSource(rootDir, declaration.getSourceFile().fileName) &&
        !into.has(symbol.name)
      ) {
        const source = declaration.getText().replace(/^export\s+/, '');
        const declared = checker.getDeclaredTypeOfSymbol(symbol);
        const literals = literalValues(declared);
        let text = source;
        if (literals && literals.length > MAX_EXPANDED_UNION) {
          text = `type ${symbol.name} = /* ${literals.length} string literals, such as ${literals
            .slice(0, 3)
            .map(value => `'${value}'`)
            .join(', ')} */;`;
        } else if (source.length > MAX_TYPE_TEXT) {
          const file = path.relative(rootDir, declaration.getSourceFile().fileName);
          const cut = source.lastIndexOf('\n', MAX_TYPE_TEXT);
          text = `${source.slice(0, cut > 0 ? cut : MAX_TYPE_TEXT)}\n  // … truncated; see ${file}`;
        }
        into.set(symbol.name, { name: symbol.name, text });
        if (depth < 2) {
          collectReferencedTypes(context, declaration, into, depth + 1);
        }
      }
    }
    ts.forEachChild(current, visit);
  };
  visit(node);
};

// Finds the function that implements a component, looking through
// `forwardRef(...)`, `memo(...)`, `Object.assign(fn, ...)`, casts and aliases.
const findFunction = (checker, node, depth = 0) => {
  if (!node || depth > 6) {
    return undefined;
  }
  if (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) {
    return node;
  }
  if (ts.isFunctionDeclaration(node)) {
    return node;
  }
  if (
    ts.isParenthesizedExpression(node) ||
    ts.isAsExpression(node) ||
    ts.isSatisfiesExpression(node) ||
    ts.isNonNullExpression(node)
  ) {
    return findFunction(checker, node.expression, depth + 1);
  }
  if (ts.isCallExpression(node)) {
    for (const argument of node.arguments) {
      const found = findFunction(checker, argument, depth + 1);
      if (found) {
        return found;
      }
    }
    return undefined;
  }
  if (ts.isVariableDeclaration(node) || ts.isPropertyAssignment(node)) {
    return findFunction(checker, node.initializer, depth + 1);
  }
  if (ts.isBinaryExpression(node)) {
    return findFunction(checker, node.right, depth + 1);
  }
  if (ts.isPropertyAccessExpression(node) && ts.isBinaryExpression(node.parent)) {
    // `Dialog.Trigger = DialogTrigger`
    return findFunction(checker, node.parent.right, depth + 1);
  }
  if (ts.isIdentifier(node)) {
    let symbol = checker.getSymbolAtLocation(node);
    if (symbol && symbol.flags & ts.SymbolFlags.Alias) {
      symbol = checker.getAliasedSymbol(symbol);
    }
    return findFunction(checker, symbol?.valueDeclaration, depth + 1);
  }
  return undefined;
};

// Reads defaults from the destructured props: `({ size = 'md', ...rest })`, or
// `const { size = 'md' } = props` in the body.
// Returns the defaults and the names of the props the implementation
// destructures, which are the props it handles itself.
const readDefaults = (checker, fn) => {
  const defaults = new Map();
  defaults.consumed = new Set();
  if (!fn) {
    return defaults;
  }
  const readPattern = pattern => {
    for (const element of pattern.elements) {
      if (!element.dotDotDotToken) {
        defaults.consumed.add((element.propertyName ?? element.name).getText());
      }
      // Skip nested patterns such as `tooltipProps: { side = 'right' } = {}`.
      if (
        !element.initializer ||
        element.dotDotDotToken ||
        !ts.isIdentifier(element.name)
      ) {
        continue;
      }
      const name = (element.propertyName ?? element.name).getText();
      const initializer = element.initializer;
      // A default that names a constant (`THEMES.Light`) is shown as its value.
      const isReference =
        ts.isIdentifier(initializer) || ts.isPropertyAccessExpression(initializer);
      const type = isReference ? checker.getTypeAtLocation(initializer) : undefined;
      const literal =
        type && (type.isStringLiteral() || type.isNumberLiteral())
          ? checker.typeToString(type, undefined, TYPE_FORMAT)
          : undefined;
      defaults.set(name, literal ?? oneLine(initializer.getText()));
    }
  };
  const parameter = fn.parameters[0];
  if (!parameter) {
    return defaults;
  }
  if (ts.isObjectBindingPattern(parameter.name)) {
    readPattern(parameter.name);
  } else if (ts.isIdentifier(parameter.name) && fn.body && ts.isBlock(fn.body)) {
    const propsName = parameter.name.text;
    for (const statement of fn.body.statements) {
      if (!ts.isVariableStatement(statement)) {
        continue;
      }
      for (const declaration of statement.declarationList.declarations) {
        if (
          ts.isObjectBindingPattern(declaration.name) &&
          declaration.initializer &&
          ts.isIdentifier(declaration.initializer) &&
          declaration.initializer.text === propsName
        ) {
          readPattern(declaration.name);
        }
      }
    }
  }
  return defaults;
};

const defaultFromDoc = (symbol, doc) => {
  const tag = tagText(symbol, 'default');
  if (tag) {
    return tag;
  }
  const match = doc.match(/Defaults? to `([^`]+)`/);
  return match ? match[1] : undefined;
};

const NO_EFFECT = /\b(has no effect|no effect)\b/i;

const collectPropSymbols = (checker, propsType) => {
  const apparent = checker.getApparentType(propsType);
  if (!apparent.isUnion()) {
    return checker
      .getPropertiesOfType(apparent)
      .map(symbol => ({ symbol, partial: false }));
  }
  // A union of prop shapes. Props every shape has come back as one merged
  // symbol; the rest are listed once and marked as partial.
  const common = checker.getPropertiesOfType(apparent);
  const seen = new Set(common.map(symbol => symbol.name));
  const entries = common.map(symbol => ({ symbol, partial: false }));
  for (const member of apparent.types) {
    for (const symbol of checker.getPropertiesOfType(member)) {
      if (!seen.has(symbol.name)) {
        seen.add(symbol.name);
        entries.push({ symbol, partial: true });
      }
    }
  }
  return entries;
};

const elementFromProps = (checker, propSymbols, location) => {
  const find = name => propSymbols.find(p => p.symbol.name === name)?.symbol;
  for (const name of ['ref', 'onClick', 'onKeyDown']) {
    const symbol = find(name);
    if (!symbol) {
      continue;
    }
    const text = checker.typeToString(
      checker.getTypeOfSymbolAtLocation(symbol, location),
      undefined,
      TYPE_FORMAT
    );
    const match = text.match(/\b(HTML[A-Za-z]*Element|SVG[A-Za-z]*Element)\b/);
    if (match) {
      return match[1];
    }
  }
  return undefined;
};

const describeProps = (context, propsType, location, implementation) => {
  const { checker, rootDir } = context;
  const defaults = readDefaults(checker, implementation);
  const propSymbols = collectPropSymbols(checker, propsType);
  const props = [];
  const element = elementFromProps(checker, propSymbols, location);
  let inheritsNative = false;

  for (const { symbol, partial } of propSymbols) {
    const origin = declarationOrigin(rootDir, symbol);
    if (origin !== 'click-ui' && symbol.name === 'aria-label') {
      inheritsNative = true;
    }
    // A required prop is always listed, wherever it is declared.
    const required = !(symbol.flags & ts.SymbolFlags.Optional) && !partial;
    // An inherited prop the implementation destructures is one it handles
    // itself (`title` on `Dialog.Content`), unlike the ones it only passes on.
    const consumed =
      defaults.consumed.has(symbol.name) &&
      !PASS_THROUGH_NAMES.has(symbol.name) &&
      !/^(on[A-Z]|aria-|data-)/.test(symbol.name);
    const listed =
      origin === 'click-ui' ||
      required ||
      (consumed && origin === 'native') ||
      (origin === 'ui-sdk' &&
        IMPORTANT_INHERITED.has(symbol.name) &&
        context.sdkProps.has(symbol.name)) ||
      (origin === 'native' && isImportantNative(element, symbol.name));
    if (!listed) {
      continue;
    }
    const type = checker.getTypeOfSymbolAtLocation(symbol, location);
    const withoutUndefined = (type.isUnion() ? type.types : [type]).filter(
      m => !(m.flags & ts.TypeFlags.Undefined)
    );
    // `prop?: never` only forbids the prop in one shape of a union; it is not usable.
    if (
      withoutUndefined.length === 0 ||
      withoutUndefined.every(m => m.flags & ts.TypeFlags.Never)
    ) {
      continue;
    }
    const doc = docOf(checker, symbol);
    const deprecated = tagText(symbol, 'deprecated');
    for (const declaration of symbol.declarations ?? []) {
      if (
        (ts.isPropertySignature(declaration) || ts.isPropertyDeclaration(declaration)) &&
        declaration.type &&
        isInRepoSource(rootDir, declaration.getSourceFile().fileName)
      ) {
        collectReferencedTypes(context, declaration.type, context.types);
      }
    }
    props.push({
      name: symbol.name,
      type: printType(checker, rootDir, symbol, type),
      required,
      default: defaults.get(symbol.name) ?? defaultFromDoc(symbol, doc),
      description: doc,
      deprecated,
      noEffect: NO_EFFECT.test(doc) || NO_EFFECT.test(deprecated ?? ''),
      origin,
      partial,
    });
  }

  props.sort((a, b) => {
    const rank = p => (p.required ? 0 : p.origin === 'click-ui' ? 1 : 2);
    return rank(a) - rank(b) || a.name.localeCompare(b.name);
  });

  return {
    props,
    element,
    inheritsNative,
    forwardsRef: propSymbols.some(p => p.symbol.name === 'ref'),
  };
};

const isComponentType = type => type.getCallSignatures().length > 0;

const propsTypeOf = (checker, type, location) => {
  const signature = type.getCallSignatures()[0];
  const parameter = signature?.parameters[0];
  return parameter ? checker.getTypeOfSymbolAtLocation(parameter, location) : undefined;
};

// Files that implement a component: its declaration file plus the relative
// imports that stay inside the same `src/components/<Dir>` folder.
const implementationFiles = (rootDir, entryFile) => {
  const componentsDir = path.join(rootDir, 'src/components') + path.sep;
  const base = entryFile.startsWith(componentsDir)
    ? path.join(componentsDir, entryFile.slice(componentsDir.length).split(path.sep)[0])
    : path.dirname(entryFile);
  const seen = new Set();
  const queue = [entryFile];
  const resolveLocal = (from, specifier) => {
    const target = path.resolve(path.dirname(from), specifier);
    const candidates = [
      target,
      `${target}.tsx`,
      `${target}.ts`,
      path.join(target, 'index.ts'),
      path.join(target, 'index.tsx'),
    ];
    return candidates.find(c => fs.existsSync(c) && fs.statSync(c).isFile());
  };
  while (queue.length > 0) {
    const file = queue.pop();
    if (seen.has(file) || /\.(test|stories)\.tsx?$/.test(file)) {
      continue;
    }
    seen.add(file);
    const source = ts.createSourceFile(
      file,
      fs.readFileSync(file, 'utf8'),
      ts.ScriptTarget.Latest,
      true
    );
    for (const statement of source.statements) {
      const specifier =
        (ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement)) &&
        statement.moduleSpecifier &&
        ts.isStringLiteral(statement.moduleSpecifier)
          ? statement.moduleSpecifier.text
          : undefined;
      if (!specifier || !specifier.startsWith('.') || specifier.endsWith('.css')) {
        continue;
      }
      const resolved = resolveLocal(file, specifier);
      if (resolved && resolved.startsWith(base + path.sep)) {
        queue.push(resolved);
      }
    }
  }
  return [...seen].sort();
};

const DATA_SELECTOR = /\[(data-[a-z0-9-]+)(?:[~|^$*]?=\s*['"]?([^'"\]]+)['"]?)?\]/g;

const readImplementation = (rootDir, files, publicComponents) => {
  const sdk = new Map();
  const uses = new Set();
  const cssFiles = new Set();
  const testIds = new Set();

  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
    for (const statement of source.statements) {
      if (
        !ts.isImportDeclaration(statement) ||
        !ts.isStringLiteral(statement.moduleSpecifier)
      ) {
        continue;
      }
      const specifier = statement.moduleSpecifier.text;
      const bindings = statement.importClause?.namedBindings;
      const names =
        bindings && ts.isNamedImports(bindings)
          ? bindings.elements.map(e => (e.propertyName ?? e.name).text)
          : [];
      if (specifier.endsWith('.module.css')) {
        cssFiles.add(path.resolve(path.dirname(file), specifier));
      } else if (specifier.startsWith('@ui-sdk/react/')) {
        const page = specifier.slice('@ui-sdk/react/'.length);
        const parts = sdk.get(page) ?? new Set();
        names.forEach(name => parts.add(name));
        sdk.set(page, parts);
      } else if (specifier.startsWith('@/components/')) {
        names.filter(name => publicComponents.has(name)).forEach(name => uses.add(name));
      }
    }
    for (const match of text.matchAll(/data-testid=(?:"([^"]+)"|\{'([^']+)'\})/g)) {
      testIds.add(match[1] ?? match[2]);
    }
  }

  const attributes = new Map();
  for (const cssFile of cssFiles) {
    if (!fs.existsSync(cssFile)) {
      continue;
    }
    const css = fs.readFileSync(cssFile, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const match of css.matchAll(DATA_SELECTOR)) {
      const values = attributes.get(match[1]) ?? new Set();
      if (match[2]) {
        values.add(match[2].trim());
      }
      attributes.set(match[1], values);
    }
  }

  return {
    sdk: [...sdk.entries()]
      .map(([page, parts]) => ({ page, parts: [...parts].sort() }))
      .sort((a, b) => a.page.localeCompare(b.page)),
    uses: [...uses].sort(),
    cssFiles: [...cssFiles].map(f => path.relative(rootDir, f)).sort(),
    styledAttributes: [...attributes.entries()]
      .map(([name, values]) => ({ name, values: [...values].sort() }))
      .sort((a, b) => a.name.localeCompare(b.name)),
    testIds: [...testIds].sort(),
  };
};

const describeComponent = (baseContext, name, symbol, type, location) => {
  const { checker, rootDir, publicComponents, sdkPropNames } = baseContext;
  const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
  const sourceFile = declaration.getSourceFile().fileName;
  const files = implementationFiles(rootDir, sourceFile);
  const implementationInfo = readImplementation(rootDir, files, publicComponents);
  const sdkProps = new Set(
    implementationInfo.sdk.flatMap(({ page }) => [...sdkPropNames(page)])
  );
  const context = { ...baseContext, sdkProps, types: new Map() };
  const propsType = propsTypeOf(checker, type, location);
  const implementation = findFunction(checker, declaration);
  const described = propsType
    ? describeProps(context, propsType, location, implementation)
    : { props: [], element: undefined, inheritsNative: false, forwardsRef: false };

  const parts = [];
  for (const property of checker.getPropertiesOfType(type)) {
    if (!/^[A-Z]/.test(property.name)) {
      continue;
    }
    const partType = checker.getTypeOfSymbolAtLocation(property, location);
    if (!isComponentType(partType)) {
      continue;
    }
    const partPropsType = propsTypeOf(checker, partType, location);
    const partDeclaration = property.valueDeclaration ?? property.declarations?.[0];
    const partImplementation = findFunction(checker, partDeclaration);
    parts.push({
      name: `${name}.${property.name}`,
      description: docOf(checker, property),
      ...(partPropsType
        ? describeProps(context, partPropsType, location, partImplementation)
        : { props: [], element: undefined, inheritsNative: false, forwardsRef: false }),
    });
  }
  parts.sort((a, b) => a.name.localeCompare(b.name));

  return {
    name,
    localName: symbol.name,
    sourceFile: path.relative(rootDir, sourceFile),
    description: docOf(checker, symbol),
    deprecated: tagText(symbol, 'deprecated'),
    ...described,
    parts,
    types: [...context.types.values()],
    ...implementationInfo,
  };
};

const describeUtility = (context, name, symbol, type, location) => {
  const { checker } = context;
  const signature = type.getCallSignatures()[0];
  // The types named in the signature, so the page can show their shape.
  const types = new Map();
  const fn = findFunction(checker, symbol.valueDeclaration);
  for (const node of [...(fn?.parameters ?? []), fn?.type].filter(Boolean)) {
    collectReferencedTypes(context, node, types);
  }
  return {
    name,
    kind: signature ? (name.startsWith('use') ? 'hook' : 'function') : 'constant',
    signature: signature
      ? oneLine(
          checker.signatureToString(
            signature,
            location,
            TYPE_FORMAT | ts.TypeFormatFlags.WriteArrowStyleSignature
          )
        )
      : oneLine(checker.typeToString(type, location, TYPE_FORMAT)),
    description: docOf(checker, symbol),
    deprecated: tagText(symbol, 'deprecated'),
    types: [...types.values()],
  };
};

// `sdkPropNames(page)` returns the prop names the UI SDK docs list for a page.
export const analyze = (rootDir, { sdkPropNames = () => new Set() } = {}) => {
  const { program, options } = createProgram(rootDir);
  const checker = program.getTypeChecker();
  const indexFile = program.getSourceFile(path.join(rootDir, 'src/index.ts'));
  const moduleSymbol = checker.getSymbolAtLocation(indexFile);
  const exported = checker.getExportsOfModule(moduleSymbol);

  const resolved = exported.map(symbol => {
    const target =
      symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    return { name: symbol.name, target };
  });

  const values = resolved.filter(({ target }) => target.flags & ts.SymbolFlags.Value);
  const typeNames = resolved
    .filter(({ target }) => !(target.flags & ts.SymbolFlags.Value))
    .map(({ name }) => name)
    .sort();

  const typed = values.map(({ name, target }) => ({
    name,
    target,
    type: checker.getTypeOfSymbolAtLocation(target, indexFile),
  }));
  const isComponent = ({ name, type }) =>
    /^[A-Z][a-z]/.test(name) && isComponentType(type);

  const componentEntries = typed.filter(isComponent);
  // Imports inside the library use the local name (`Flag`), not the public alias (`Flags`).
  const publicComponents = new Map(
    componentEntries.map(({ name, target }) => [target.name, name])
  );
  const context = { checker, rootDir, publicComponents, sdkPropNames };

  const components = componentEntries
    .map(({ name, target, type }) =>
      describeComponent(context, name, target, type, indexFile)
    )
    .map(component => ({
      ...component,
      uses: [...new Set(component.uses.map(local => publicComponents.get(local)))]
        .filter(used => used !== component.name)
        .sort(),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const utilities = typed
    .filter(entry => !isComponent(entry))
    .map(({ name, target, type }) =>
      describeUtility(context, name, target, type, indexFile)
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  // The names an agent may pass as an icon, logo or flag.
  const assetNames = ['IconName', 'LogoName', 'FlagName']
    .map(name => {
      const entry = resolved.find(item => item.name === name);
      const values =
        entry && literalValues(checker.getDeclaredTypeOfSymbol(entry.target));
      return values ? { type: name, values } : undefined;
    })
    .filter(Boolean);

  return { components, utilities, typeNames, assetNames, compilerOptions: options };
};
