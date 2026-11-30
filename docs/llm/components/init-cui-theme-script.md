# InitCUIThemeScript

> An inline script for `<head>` that applies the saved theme before React hydrates.

- Import: `import { InitCUIThemeScript } from '@clickhouse/click-ui';`
- Family: Setup
- Source: `src/theme/InitCUIThemeScript/InitCUIThemeScript.tsx`

## Usage

```tsx
import { InitCUIThemeScript } from '@clickhouse/click-ui';

export const Head = () => (
  <head>
    <InitCUIThemeScript defaultTheme="light" />
  </head>
);
```

Used with server rendering to avoid a flash of the wrong theme. It reads the theme that `ClickUIProvider` saved in `localStorage` (`persistTheme`).

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `attribute` | `string` | no | `THEME_ATTRIBUTE` |  |
| `defaultTheme` | `'dark' \| 'light'` | no | `THEMES.Light` |  |
| `nonce` | `string` | no |  |  |
| `storageKey` | `string` | no | `CUI_THEME_STORAGE_KEY` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type ThemeName = 'dark' | 'light';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- Render it in `<head>`, not inside `ClickUIProvider`. Use the same `storageKey` in both if you change it.
- Under a Content Security Policy, pass the request `nonce`.
