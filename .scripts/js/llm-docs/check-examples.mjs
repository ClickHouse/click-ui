// Extracts every ```tsx block from the generated docs into its own file and
// type-checks them against the library source with the repo's compiler options.
// A block that does not compile fails the generator.

import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const FENCE = /```tsx[^\n]*\n([\s\S]*?)```/g;

// `outputs` maps a path relative to the repo root to the file's content.
export const extractExamples = outputs => {
  const examples = [];
  for (const [relativePath, content] of outputs) {
    let index = 0;
    for (const match of content.matchAll(FENCE)) {
      index += 1;
      const id = `${relativePath.replace(/[^A-Za-z0-9]+/g, '_')}_${index}`;
      examples.push({ id, source: relativePath, index, code: match[1] });
    }
  }
  return examples;
};

export const typecheckExamples = ({ rootDir, outDir, examples, compilerOptions }) => {
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const fileById = new Map();
  for (const example of examples) {
    const file = path.join(outDir, `${example.id}.tsx`);
    fs.writeFileSync(file, example.code);
    fileById.set(fs.realpathSync(file), example);
  }

  // Same options as `yarn typecheck`. The example files live outside the repo,
  // so the package name and bare imports are pointed back at it.
  const options = {
    ...compilerOptions,
    noEmit: true,
    paths: {
      '@clickhouse/click-ui': [path.join(rootDir, 'src/index.ts')],
      '@/*': [path.join(rootDir, 'src/*')],
      '*': [
        path.join(rootDir, 'node_modules/@types/*'),
        path.join(rootDir, 'node_modules/*'),
      ],
    },
  };

  const program = ts.createProgram({
    rootNames: [...fileById.keys(), path.join(rootDir, 'src/vite-env.d.ts')],
    options,
  });

  const failures = new Map();
  for (const diagnostic of ts.getPreEmitDiagnostics(program)) {
    const fileName = diagnostic.file?.fileName;
    const example = fileName && fileById.get(fileName);
    if (!example) {
      continue;
    }
    const { line } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start ?? 0);
    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, ' ');
    const list = failures.get(example.id) ?? { example, messages: [] };
    list.messages.push(`line ${line + 1}: TS${diagnostic.code} ${message}`);
    failures.set(example.id, list);
  }

  return { checked: examples.length, failures: [...failures.values()] };
};
