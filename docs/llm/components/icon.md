# Icon

> An icon, logo or flag from the Click UI set, by name.

- Import: `import { Icon } from '@clickhouse/click-ui';`
- Family: Assets
- Source: `src/components/Icon/Icon.tsx`
- Renders these Click UI components: [Flags](./flags.md), [Logo](./logo.md)

## Usage

```tsx
import { Icon } from '@clickhouse/click-ui';

export const Example = () => (
  <Icon
    name="check"
    size="md"
    aria-hidden
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | `ImageName` | yes |  |  |
| `color` | `string` | no |  | The color of the icon. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  | The size of the icon. |
| `state` | `'default' \| 'success' \| 'warning' \| 'danger' \| 'info'` | no |  | The visual state of the icon. Only in some prop combinations. |
| `theme` | `'dark' \| 'light'` | no |  |  |
| `title` | `string` | no |  | Names the icon for assistive technology, like `aria-label`. Only in some prop combinations. |

Also accepts the native attributes of `SVGElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type AssetSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type ThemeName = 'dark' | 'light';

type ImageName = /* 302 string literals, such as 'activity', 'airbyte', 'alarm' */;

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type LogoName = /* 79 string literals, such as 'airbyte', 'alloydb', 'apache-iceberg' */;

type FlagName = /* 41 string literals, such as 'australia', 'austria', 'bahrain' */;

type PaymentName = 'amex' | 'mastercard' | 'paypal' | 'visa';

type IconState = 'default' | 'success' | 'warning' | 'danger' | 'info';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

- Add `aria-hidden` when the icon sits next to text that says the same thing. An icon that stands alone needs `aria-label`.

## Common mistakes

- `name` must be one of the names in the `IconName`, `LogoName` or `FlagName` types, all listed in `asset-names.md` next to the component pages. Names are kebab-case. Do not invent names; a wrong one is a type error.
- `size` is a token (`'xs'` to `'xxl'`), not pixels.
- Do not import SVG files or another icon library for icons that exist here.
