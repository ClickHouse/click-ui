# FullWidthTabs

> Tabs whose triggers share the full width of the container equally.

- Import: `import { FullWidthTabs } from '@clickhouse/click-ui';`
- Family: Display (Storybook `Display/FullWidthTabs`)
- Source: `src/components/Tabs/Tabs.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/tabs`

## Usage

```tsx
import { FullWidthTabs, Text } from '@clickhouse/click-ui';

export const Example = () => (
  <FullWidthTabs
    defaultValue="overview"
    ariaLabel="Service sections"
  >
    <FullWidthTabs.TriggersList>
      <FullWidthTabs.Trigger value="overview">Overview</FullWidthTabs.Trigger>
      <FullWidthTabs.Trigger value="settings">Settings</FullWidthTabs.Trigger>
    </FullWidthTabs.TriggersList>
    <FullWidthTabs.Content value="overview">
      <Text>Overview content</Text>
    </FullWidthTabs.Content>
    <FullWidthTabs.Content value="settings">
      <Text>Settings content</Text>
    </FullWidthTabs.Content>
  </FullWidthTabs>
);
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

Render the parts inside `<FullWidthTabs>`.

### FullWidthTabs.Content

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | `string` | yes |  | Value of the trigger this content belongs to. |
| `asChild` | `boolean` | no |  | Renders the single child element as the panel. The child must forward `ref` and props. |
| `forceMount` | `true` | no |  | Keeps the content in the page, hidden, while its tab is not selected. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### FullWidthTabs.Trigger

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | `string` | yes |  | Pairs the trigger with the content of the same value. |
| `asChild` | `boolean` | no |  | Renders the single child element as the tab. The child must forward `ref` and props. |
| `width` | `string` | no |  | Fixed CSS width. Without it the trigger stretches. |
| `disabled` | `boolean` | no |  | Native attribute. |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLButtonElement`.

### FullWidthTabs.TriggersList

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

- The parts (`FullWidthTabs.Content`, `FullWidthTabs.Trigger`, `FullWidthTabs.TriggersList`) are properties of `FullWidthTabs`, not separate exports, and only work inside `<FullWidthTabs>`.
- Same parts and props as `Tabs`. Each `Trigger` and its `Content` share a `value`.
