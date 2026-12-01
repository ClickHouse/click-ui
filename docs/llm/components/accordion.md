# Accordion

> A single collapsible section with a title that shows or hides its content.

- Import: `import { Accordion } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Accordion`
- Family: Accordion (Storybook `Accordion/Accordion`)
- Source: `src/components/Accordion/Accordion.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/accordion`
- Renders these Click UI components: [Spacer](./spacer.md), [Text](./text.md)

## Usage

```tsx
import { Accordion, Text } from '@clickhouse/click-ui';

export const Example = () => (
  <Accordion title="Advanced settings">
    <Text>Shown when the section is open.</Text>
  </Accordion>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `React.ReactNode` | yes |  |  |
| `title` | `ReactNode` | yes |  |  |
| `color` | `'default' \| 'link'` | no | `'default'` |  |
| `defaultValue` | `string` | no |  | Pass `item` to start open, when uncontrolled. |
| `dir` | `'ltr' \| 'rtl'` | no |  |  |
| `disabled` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no | `false` |  |
| `gap` | `'sm' \| 'md' \| 'lg'` | no |  |  |
| `icon` | `IconName` | no |  |  |
| `iconSize` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  |  |
| `onValueChange` | `(value: string) => void` | no |  | Called with `item` when the accordion opens and an empty string when it closes. |
| `orientation` | `'horizontal' \| 'vertical'` | no | `'vertical'` | Only sets `data-orientation` on the root. Defaults to `vertical`. |
| `size` | `'sm' \| 'md' \| 'lg'` | no | `'md'` |  |
| `value` | `string` | no |  | `item` when open, an empty string when closed. Pass it to control the accordion. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type Color = 'default' | 'link';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type AssetSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type Gap = 'sm' | 'md' | 'lg';

type Size = 'sm' | 'md' | 'lg';
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/Accordion/Accordion.module.css`), so they are present on the rendered elements:

- `data-disabled`
- `data-open`

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `Accordion` | `[data-slot="accordion"]` | `data-disabled` |
| `AccordionItem` | `[data-slot="accordion-item"]` | `data-open`, `data-closed`, `data-disabled` |
| `AccordionTrigger` | `[data-slot="accordion-trigger"]` | `data-open`, `data-closed`, `data-disabled` |
| `AccordionPanel` | `[data-slot="accordion-panel"]` | `data-open`, `data-closed`, `data-disabled`, `data-starting-style`, `data-ending-style` |

## Keyboard and accessibility

Keyboard, from the tested behaviour of the UI SDK `accordion` behaviour:

- Tab moves through every trigger in order, disabled ones included.
- Enter toggles the focused trigger's panel.
- Space toggles the focused trigger's panel.
- Enter on a disabled trigger does nothing.
- Tab moves from an expanded trigger into its panel.
- Keys pressed in quick succession are never lost.
- Arrow keys leave focus where it is.

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/accordion.md`.

## Common mistakes

- For several sections that open one at a time, use `MultiAccordion`, not a stack of `Accordion`.
