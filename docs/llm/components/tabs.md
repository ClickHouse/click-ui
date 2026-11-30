# Tabs

> Tabs that switch between panels of content.

- Import: `import { Tabs } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Tabs`
- Family: Display (Storybook `Display/Tabs`)
- Source: `src/components/Tabs/Tabs.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/tabs`

## Usage

```tsx
import { Tabs, Text } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [tab, setTab] = useState('overview');
  return (
    <Tabs
      value={tab}
      onValueChange={setTab}
      ariaLabel="Service sections"
    >
      <Tabs.TriggersList>
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
      </Tabs.TriggersList>
      <Tabs.Content value="overview">
        <Text>Overview content</Text>
      </Tabs.Content>
      <Tabs.Content value="settings">
        <Text>Settings content</Text>
      </Tabs.Content>
    </Tabs>
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `activationMode` | `'automatic' \| 'manual'` | no | `automatic` | `manual` waits for Enter or Space to select the focused tab. Defaults to `automatic`. |
| `ariaLabel` | `string` | no |  |  |
| `asChild` | `boolean` | no |  | Renders the single child element as the root. The child must forward `ref` and props. |
| `defaultValue` | `string` | no |  | Tab selected at first, when uncontrolled. Without it no tab is selected. |
| `dir` | `'ltr' \| 'rtl'` | no |  |  |
| `onValueChange` | `(value: string) => void` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no | `horizontal` | Defaults to `horizontal`. |
| `value` | `string` | no |  | Selected tab, when controlled. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Parts

Render the parts inside `<Tabs>`.

### Tabs.Content

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | `string` | yes |  | Value of the trigger this content belongs to. |
| `asChild` | `boolean` | no |  | Renders the single child element as the panel. The child must forward `ref` and props. |
| `forceMount` | `true` | no |  | Keeps the content in the page, hidden, while its tab is not selected. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### Tabs.Trigger

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | `string` | yes |  | Pairs the trigger with the content of the same value. |
| `asChild` | `boolean` | no |  | Renders the single child element as the tab. The child must forward `ref` and props. |
| `disabled` | `boolean` | no |  | Native attribute. |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLButtonElement`.

### Tabs.TriggersList

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `asChild` | `boolean` | no |  | Renders the single child element as the list. The child must forward `ref` and props. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

## Data attributes

Click UI's own styles select on these attributes (`src/components/Tabs/Tabs.module.css`), so they are present on the rendered elements:

- `data-disabled`
- `data-selected`

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `Tabs` | `[data-slot="tabs"]` | `data-orientation` (`horizontal`, `vertical`), `data-activation-direction` (`none`, `left`, `right`, `up`, `down`) |
| `TabsList` | `[data-slot="tabs-list"]` | `data-orientation` (`horizontal`, `vertical`), `data-activation-direction` (`none`, `left`, `right`, `up`, `down`), `data-has-icons` |
| `TabsTab` | `[data-slot="tabs-tab"]` | `data-selected`, `data-orientation` (`horizontal`, `vertical`), `data-activation-direction` (`none`, `left`, `right`, `up`, `down`), `data-disabled`, `data-has-icon` |
| `TabsPanel` | `[data-slot="tabs-panel"]` | `data-selected`, `data-orientation` (`horizontal`, `vertical`), `data-activation-direction` (`none`, `left`, `right`, `up`, `down`), `data-starting-style`, `data-ending-style` |

## Keyboard and accessibility

Keyboard, from the tested behaviour of the UI SDK `tabs` behaviour:

- Tab moves focus to the selected tab.
- ArrowRight and ArrowLeft move focus and select the tab.
- ArrowRight and ArrowLeft skip tabs the page hides.
- Disabled tabs are focusable but never selected.
- Focus wraps at both ends.
- Home and End move to the first and last tabs.
- ArrowUp and ArrowDown do nothing in a horizontal tab list.
- Arrow keys with a modifier are left to the browser.
- Keys pressed in quick succession are never lost.
- Tab moves focus from the tab list into the selected panel.

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/tabs.md`.

## Common mistakes

- The parts (`Tabs.Content`, `Tabs.Trigger`, `Tabs.TriggersList`) are properties of `Tabs`, not separate exports, and only work inside `<Tabs>`.
- The list part is `Tabs.TriggersList` (not `Tabs.List`) and a tab is `Tabs.Trigger`. Each `Trigger` and its `Content` share a `value`.
- Name the tab list with `ariaLabel`.
- Without `value` or `defaultValue` no tab is selected at first; pass one of them.
