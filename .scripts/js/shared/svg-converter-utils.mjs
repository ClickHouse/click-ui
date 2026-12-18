// TODO: Move to .scripts/js once https://github.com/ClickHouse/click-ui/pull/784 is merged, or create a new PR while waiting for approval to introduce the file architecture change earliest

// TODO: rename scripts? decide if dashes or _ for script naming, maybe best _

import fs from 'fs';
import path from 'path';

export const WARNING_AUTO_GENERATED_FILE = `/*
 ** WARNING: Auto-generated file!
 ** Do NOT modify it, your changes will be lost!
 ** If you find need to modify manually,
 ** report the issue immediately.
 */`;

export const filenameToKebabCase = filename => {
  return filename
    .replace(/_/g, '-')
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase();
};

export const filenameToComponentName = filename => {
  return filename.replace(/-/g, '_');
};

export const getComponentFiles = dir => {
  const files = fs.readdirSync(dir);
  return files
    .filter(
      file =>
        file.endsWith('.tsx') &&
        file !== 'index.ts' &&
        // Skip colocated Storybook/test files - they are not assets
        !/\.(stories|test|spec)\.tsx$/.test(file)
    )
    .map(file => path.basename(file, '.tsx'));
};

const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ARROW_COMPONENT =
  /^(const \w+ = \([^)]*\)(?:: [\w.<>]+)?) => \(\n([\s\S]*?)\n\);$/gm;

const STATIC_ID_REFERENCE = /["']url\(#|href="#/;

const addUseIdImport = source => {
  if (/import \{[^}]*\buseId\b[^}]*\} from 'react';/.test(source)) {
    return source;
  }
  const namedImport = /^import \{([^}]*)\} from 'react';$/m;
  if (namedImport.test(source)) {
    return source.replace(
      namedImport,
      (_, names) => `import {${names.trimEnd()}, useId } from 'react';`
    );
  }
  const defaultImport = /^import React from 'react';$/m;
  if (defaultImport.test(source)) {
    return source.replace(defaultImport, "import React, { useId } from 'react';");
  }
  return `import { useId } from 'react';\n${source}`;
};

// Inline SVG ids are global to the page, so a static id breaks when the same asset renders twice.
export const addInstanceIds = source => {
  let changed = false;

  const output = source.replace(ARROW_COMPONENT, (block, head, jsx) => {
    const ids = [...jsx.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    const referenced = ids.filter(
      id => jsx.includes(`#${id})`) || jsx.includes(`"#${id}"`)
    );
    if (referenced.length === 0) {
      return block;
    }

    let body = jsx;
    for (const id of referenced) {
      const escaped = escapeRegExp(id);
      body = body
        .replace(new RegExp(`\\bid="${escaped}"`, 'g'), `id={\`\${uid}-${id}\`}`)
        .replace(new RegExp(`="url\\(#${escaped}\\)"`, 'g'), `={\`url(#\${uid}-${id})\`}`)
        .replace(
          new RegExp(`(href|xlinkHref)="#${escaped}"`, 'g'),
          `$1={\`#\${uid}-${id}\`}`
        );
    }

    changed = true;
    return `${head} => {\n  const uid = useId();\n  return (\n${body}\n  );\n};`;
  });

  if (STATIC_ID_REFERENCE.test(output)) {
    throw new Error(
      'The SVG references an id that addInstanceIds could not make unique. Fix the asset by hand.'
    );
  }

  return changed ? addUseIdImport(output) : output;
};

export const detectExportType = filepath => {
  const content = fs.readFileSync(filepath, 'utf-8');
  if (content.match(/export\s+const\s+\w+/)) {
    return 'named';
  }

  return 'default';
};

export const sortComponentsByKebabName = files => {
  return files
    .map(name => ({ name, kebab: filenameToKebabCase(name) }))
    .sort((a, b) => a.kebab.localeCompare(b.kebab));
};

export const generateTypesContent = (sortedComponents, config) => {
  const names = sortedComponents.map(({ kebab }) => `  | '${kebab}'`);
  const propsName = config.propsTypeName || config.typeName.replace('Name', 'Props');

  return `import type { SVGAttributes } from 'react';
import type { AssetSize } from '@/types';
import type { ThemeName } from '@/theme/theme.types';

export type ${config.typeName} =
${names.join('\n')};

export interface ${propsName} extends SVGAttributes<SVGElement> {
  name: ${config.typeName};
  theme?: ThemeName;
  size?: AssetSize;
}
`;
};

export const generateRegistryContent = (sortedComponents, config, assetFiles, isDark) => {
  const imports = sortedComponents
    .map(({ name }) => {
      const assetInfo = assetFiles.find(f => f.filename === name);
      const componentName = filenameToComponentName(name);
      if (assetInfo && assetInfo.exportType === 'named') {
        return `import { ${componentName} } from '../${name}';`;
      }
      return `import ${componentName} from '../${name}';`;
    })
    .join('\n');

  const exports = sortedComponents
    .map(({ kebab, name }) => {
      const componentName = filenameToComponentName(name);
      return `  '${kebab}': ${componentName},`;
    })
    .join('\n');

  return `${WARNING_AUTO_GENERATED_FILE}

${imports}
import { ${config.typeName} } from './types';
import type { SVGAssetProps } from '@/types';
import type { ComponentType } from 'react';

const ${config.registryName}: Record<
  ${config.typeName},
  ComponentType<SVGAssetProps>
> = {
${exports}
};

export default ${config.registryName};
`;
};

export const writeTypesFile = (systemDir, sortedComponents, config) => {
  const content = generateTypesContent(sortedComponents, config);
  fs.writeFileSync(path.join(systemDir, 'types.ts'), content);
};

export const writeRegistryFiles = (systemDir, sortedComponents, config, assetFiles) => {
  const lightContent = generateRegistryContent(
    sortedComponents,
    config,
    assetFiles,
    false
  );
  const darkContent = generateRegistryContent(sortedComponents, config, assetFiles, true);

  fs.writeFileSync(path.join(systemDir, `${config.registryName}.ts`), lightContent);
  fs.writeFileSync(
    path.join(systemDir, `${config.registryName.replace('Light', 'Dark')}.ts`),
    darkContent
  );
};

export const regenerateAssetType = config => {
  const files = getComponentFiles(config.dir);
  const sorted = sortComponentsByKebabName(files);

  writeTypesFile(config.systemDir, sorted, {
    typeName: config.typeName,
    propsTypeName: config.propsTypeName,
    themePropsType: config.themePropsType,
    importPath: config.themeImportPath,
  });

  const assetFiles = sorted.map(({ name, kebab }) => ({
    filename: name,
    componentName: filenameToComponentName(name),
    kebab,
    exportType: 'default',
  }));

  writeRegistryFiles(
    config.systemDir,
    sorted,
    {
      registryName: config.registryName,
      typeName: config.typeName,
      themePropsType: config.themePropsType,
    },
    assetFiles
  );
};
