# MultiAccordion

> A group of collapsible sections; one or several can be open.

- Import: `import { MultiAccordion } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/MultiAccordion`
- Family: Accordion (Storybook `Accordion/MultiAccordion`)
- Source: `src/components/MultiAccordion/MultiAccordion.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/accordion`
- Renders these Click UI components: [Container](./container.md), [Spacer](./spacer.md), [Text](./text.md)

## Usage

```tsx
import { MultiAccordion, Text } from '@clickhouse/click-ui';

export const Example = () => (
  <MultiAccordion
    type="single"
    collapsible
    defaultValue="connect"
  >
    <MultiAccordion.Item
      value="connect"
      title="Connect"
    >
      <Text>Connection details.</Text>
    </MultiAccordion.Item>
    <MultiAccordion.Item
      value="import"
      title="Import data"
    >
      <Text>Import options.</Text>
    </MultiAccordion.Item>
  </MultiAccordion>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `React.ReactNode` | yes |  | `MultiAccordion.Item` elements. |
| `type` | `'multiple' \| 'single'` | yes |  |  |
| `collapsible` | `boolean` | no | `false` | Lets the open item close when pressed again. Defaults to `false`. Only in some prop combinations. |
| `defaultValue` | `string \| string[]` | no |  | Item open at first, when uncontrolled. Items open at first, when uncontrolled. |
| `dir` | `'ltr' \| 'rtl'` | no |  |  |
| `disabled` | `boolean` | no |  | Stops every item from opening or closing. |
| `fillWidth` | `boolean` | no | `true` |  |
| `gap` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no | `'md'` | Space between items. |
| `markAsCompleted` | `MarkAsCompletedFunctionType` | no |  | Called with an item's `value` when its check is clicked. |
| `onValueChange` | `((value: string) => void) \| ((value: string[]) => void)` | no |  | Called with the open item's value, or an empty string when it closes. |
| `orientation` | `'horizontal' \| 'vertical'` | no | `'vertical'` | Only sets `data-orientation` on the root. Defaults to `vertical`. |
| `showBorder` | `boolean` | no | `true` | Shows a border around each item. |
| `showCheck` | `boolean` | no | `false` | Shows a completion check on each item. |
| `size` | `'none' \| 'sm' \| 'md' \| 'lg'` | no | `'md'` |  |
| `value` | `string \| string[]` | no |  | Open item, when controlled. An empty string closes every item. Open items, when controlled. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Parts

Render the parts inside `<MultiAccordion>`.

### MultiAccordion.Item

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `title` | `ReactNode` | yes |  | Header content. |
| `value` | `string` | yes |  | Identifies the item in the accordion's value. |
| `color` | `'default' \| 'link'` | no |  |  |
| `disabled` | `boolean` | no |  | Stops the item from opening or closing. |
| `gap` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  | Space between the header and the content. |
| `icon` | `IconName` | no |  | Icon shown next to the title. |
| `iconSize` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  |  |
| `isCompleted` | `boolean` | no | `false` |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type Size = 'none' | 'sm' | 'md' | 'lg';

type GapOptions = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type MarkAsCompletedFunctionType = (value: string) => void | Promise<void>;

type Color = 'default' | 'link';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type AssetSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type SizeType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/MultiAccordion/MultiAccordion.module.css`), so they are present on the rendered elements:

- `data-disabled`
- `data-icon` (`accordion-status`)
- `data-open`

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `Accordion` | `[data-slot="accordion"]` | `data-disabled` |
| `AccordionItem` | `[data-slot="accordion-item"]` | `data-open`, `data-closed`, `data-disabled` |
| `AccordionTrigger` | `[data-slot="accordion-trigger"]` | `data-open`, `data-closed`, `data-disabled` |
| `AccordionPanel` | `[data-slot="accordion-panel"]` | `data-open`, `data-closed`, `data-disabled`, `data-starting-style`, `data-ending-style` |

`data-testid` values set by the component: `accordion-status-icon`.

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

- The parts (`MultiAccordion.Item`) are properties of `MultiAccordion`, not separate exports, and only work inside `<MultiAccordion>`.
- `type` is required. With `type="single"`, `value` is a string; with `type="multiple"` it is a string array.
- With `type="single"`, the open section can only be closed again when `collapsible` is set.
