# ClickUIProvider

> The required root provider: sets the theme and provides toasts and tooltip settings.

- Import: `import { ClickUIProvider } from '@clickhouse/click-ui';`
- Family: Setup
- Source: `src/providers/ClickUIProvider.tsx`
- Renders these Click UI components: [ToastProvider](./toast-provider.md)

## Usage

```tsx
import { ClickUIProvider, Text } from '@clickhouse/click-ui';
import type { ThemeName } from '@clickhouse/click-ui';
import { useState } from 'react';

export const App = () => {
  const [theme] = useState<ThemeName>('light');
  return (
    <ClickUIProvider
      theme={theme}
      config={{ tooltip: { delayDuration: 200 } }}
    >
      <Text>Every Click UI component goes inside the provider.</Text>
    </ClickUIProvider>
  );
};
```

The provider imports the design tokens and writes `data-cui-theme` on `<html>`. It already contains a `ToastProvider`, so `useToast` works anywhere inside it.

In a Next.js App Router app the provider must be in a client component (`'use client'`).

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `theme` | `'dark' \| 'light'` | yes |  |  |
| `config` | `{ tooltip?: TooltipProviderConfig; toast?: Omit<ToastProviderProps, 'children'>; }` | no | `{}` |  |
| `persistTheme` | `boolean` | no | `true` |  |
| `storageKey` | `string` | no | `CUI_THEME_STORAGE_KEY` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
interface TooltipProviderConfig {
  /** Milliseconds the pointer rests on a trigger before its tooltip opens. */
  delayDuration?: number;
  /**
   * @deprecated No effect. Moving between tooltips without the delay is handled by the tooltips themselves.
   */
  skipDelayDuration?: number;
  /**
   * @deprecated No effect. Tooltip content always stays open while the pointer is over it.
   */
  disableHoverableContent?: boolean;
}

interface ToastProviderProps {
  children?: ReactNode;
  /** Bottom corner the toasts sit in; follows the writing direction. Defaults to `end`. */
  align?: ToastAlignment;
  /** Milliseconds a toast shows unless it sets its own. Defaults to `5000`. */
  duration?: number;
  /** Accessible name of the toast region. Defaults to `Notifications`. */
  label?: string;
  /**
   * @deprecated No effect. Toasts swipe down or toward the edge they are aligned to.
   */
  swipeDirection?: 'right' | 'left' | 'up' | 'down';
  /**
   * @deprecated No effect. The swipe distance is fixed.
   */
  swipeThreshold?: number;
}

type ToastAlignment = 'start' | 'end';

type ThemeName = 'dark' | 'light';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- `theme` is required and is `'light'` or `'dark'`. The provider does not follow the system setting; the app owns the theme state.
- Render one provider at the root, not one per page or per component.
- Do not import any Click UI CSS file. The components import their own styles.
