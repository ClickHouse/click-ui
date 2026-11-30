# PortalProvider

> Sets the element that dialogs, popovers, menus and tooltips below it render into.

- Import: `import { PortalProvider } from '@clickhouse/click-ui';`
- Family: Setup
- Source: `src/providers/PortalProvider.tsx`

## Usage

```tsx
import { PortalProvider, Text } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setContainer}>
      <PortalProvider container={container}>
        <Text>Popups opened in here render inside the div above.</Text>
      </PortalProvider>
    </div>
  );
};
```

Only needed when popups must stay inside one element, such as a shadow root, an iframe or a fullscreen element. Without it they render in place, in the top layer.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `container` | `PortalContainer` | no | `null` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
type PortalContainer = HTMLElement | null;
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.
