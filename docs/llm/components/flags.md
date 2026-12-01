# Flags

> A country flag image, by name.

- Import: `import { Flags } from '@clickhouse/click-ui';`
- Family: Assets (Storybook `Assets/Flag`)
- Source: `src/components/Assets/Flags/system/Flag.tsx`

## Usage

```tsx
import { Flags } from '@clickhouse/click-ui';

export const Example = () => (
  <Flags
    name="united-states"
    size="md"
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | `FlagName \| AssetAlias \| AssetDeprecatedName` | yes |  |  |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  |  |
| `theme` | `'dark' \| 'light'` | no |  |  |

Also accepts the native attributes of `SVGElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type FlagName = /* 41 string literals, such as 'australia', 'austria', 'bahrain' */;

type AssetAlias = keyof typeof ASSET_NAME_MAPPINGS.aliases;

type AssetDeprecatedName = keyof typeof ASSET_NAME_MAPPINGS.deprecated;

type AssetSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type ThemeName = 'dark' | 'light';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`SVGElement`).

## Common mistakes

- The export is `Flags` (plural), and it renders one flag. `name` is kebab-case; the valid names are in `asset-names.md`.
