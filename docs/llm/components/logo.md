# Logo

> A product or company logo, by name.

- Import: `import { Logo } from '@clickhouse/click-ui';`
- Family: Assets (Storybook `Assets/Logo`)
- Source: `src/components/Assets/Logos/system/Logo.tsx`

## Usage

```tsx
import { Logo } from '@clickhouse/click-ui';

export const Example = () => (
  <Logo
    name="clickhouse"
    size="lg"
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | `LogoName \| AssetAlias \| AssetDeprecatedName` | yes |  |  |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  |  |
| `theme` | `'dark' \| 'light'` | no |  |  |

Also accepts the native attributes of `SVGElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type LogoName = /* 79 string literals, such as 'airbyte', 'alloydb', 'apache-iceberg' */;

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

- `name` must be one of `LogoName`. `theme` picks the light or dark artwork and defaults to the active theme.
