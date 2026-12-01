# Flyout

> A side panel that slides in from the edge of the page, with header, body and footer.

- Import: `import { Flyout } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Flyout`
- Family: Display (Storybook `Display/Flyout`)
- Source: `src/components/Flyout/Flyout.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/dialog`
- Renders these Click UI components: [Button](./button.md), [CodeBlock](./code-block.md), [Container](./container.md), [Dialog](./dialog.md), [Separator](./separator.md), [Spacer](./spacer.md)

## Usage

```tsx
import { Button, Flyout, Text } from '@clickhouse/click-ui';

export const Example = () => (
  <Flyout>
    <Flyout.Trigger>
      <Button label="Show details" />
    </Flyout.Trigger>
    <Flyout.Content strategy="fixed">
      <Flyout.Header
        title="Service details"
        description="Read-only"
      />
      <Flyout.Body>
        <Flyout.Element>
          <Text>Content goes here.</Text>
        </Flyout.Element>
      </Flyout.Body>
      <Flyout.Footer>
        <Flyout.Close label="Close" />
      </Flyout.Footer>
    </Flyout.Content>
  </Flyout>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `defaultOpen` | `boolean` | no |  |  |
| `modal` | `boolean` | no | `false` | Defaults to `true`: the page behind is inert and focus stays inside. `false` leaves the page usable: Escape and a press outside still close the dialog, but moving focus out of it (with Tab, for example) does not. |
| `onOpenChange` | `(open: boolean, details: DialogOpenChangeDetails) => void` | no |  | `details.reason` says what asked for the change, such as `escape-key`. |
| `open` | `boolean` | no |  |  |

## Parts

Render the parts inside `<Flyout>`.

### Flyout.Body

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `align` | `'default' \| 'top'` | no |  |  |
| `alignItems` | `'start' \| 'center' \| 'end' \| 'stretch'` | no |  |  |
| `children` | `React.ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `component` | `'div'` | no |  |  |
| `display` | `string` | no |  |  |
| `fillHeight` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no |  |  |
| `gap` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  |  |
| `grow` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `isOverflowScroll` | `boolean` | no |  |  |
| `isResponsive` | `boolean` | no |  |  |
| `justifyContent` | `'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'start' \| 'end' \| 'left' \| 'right'` | no |  |  |
| `maxHeight` | `string` | no |  |  |
| `maxWidth` | `string` | no |  |  |
| `minHeight` | `string` | no |  |  |
| `minWidth` | `string` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no |  |  |
| `overflow` | `string` | no |  |  |
| `padding` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  |  |
| `shrink` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `wrap` | `'nowrap' \| 'wrap' \| 'wrap-reverse'` | no |  |  |

### Flyout.Close

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `align` | `'center' \| 'left'` | no |  | Only in some prop combinations. |
| `autoFocus` | `boolean` | no |  | Only in some prop combinations. |
| `children` | `ReactNode` | no |  |  |
| `disabled` | `boolean` | no |  | Only in some prop combinations. |
| `fillWidth` | `boolean` | no |  | Only in some prop combinations. |
| `htmlType` | `'button' \| 'reset' \| 'submit'` | no |  | Used for native button type attribute. Only in some prop combinations. |
| `iconLeft` | `IconName` | no |  | Only in some prop combinations. |
| `iconRight` | `IconName` | no |  | Only in some prop combinations. |
| `label` | `string` | no |  | Only in some prop combinations. |
| `loading` | `boolean` | no |  | Only in some prop combinations. |
| `type` | `'primary' \| 'secondary' \| 'empty' \| 'danger'` | no |  | The visual style variant of the button. Only in some prop combinations. |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

### Flyout.CodeBlock

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `statement` | `string` | yes |  |  |
| `alignItems` | `'start' \| 'center' \| 'end' \| 'stretch'` | no |  |  |
| `children` | `React.ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `component` | `'div'` | no |  |  |
| `display` | `string` | no |  |  |
| `fillHeight` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no |  |  |
| `gap` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  |  |
| `grow` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `isOverflowScroll` | `boolean` | no |  |  |
| `isResponsive` | `boolean` | no |  |  |
| `justifyContent` | `'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'start' \| 'end' \| 'left' \| 'right'` | no |  |  |
| `language` | `string` | no |  |  |
| `maxHeight` | `string` | no |  |  |
| `maxWidth` | `string` | no |  |  |
| `minHeight` | `string` | no |  |  |
| `minWidth` | `string` | no |  |  |
| `onCopy` | `(value: string) => void \| Promise<void>` | no |  |  |
| `onCopyError` | `(error: string) => void \| Promise<void>` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no |  |  |
| `overflow` | `string` | no |  |  |
| `padding` | `'none' \| 'xxs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no |  |  |
| `showLineNumbers` | `boolean` | no |  |  |
| `showWrapButton` | `boolean` | no |  |  |
| `shrink` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `type` | `'default' \| 'inline'` | no |  |  |
| `wrap` | `'nowrap' \| 'wrap' \| 'wrap-reverse'` | no |  |  |
| `wrapLines` | `boolean` | no |  |  |

### Flyout.Content

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `align` | `'start' \| 'end'` | no | `'end'` |  |
| `closeOnInteractOutside` | `boolean` | no | `false` | Whether a press outside the flyout closes it. Defaults to `false`. Focus moving out of the flyout (with Tab, for example) never closes it. |
| `container` | `HTMLElement \| null` | no |  |  |
| `hasShadow` | `boolean` | no | `true` | Whether to show a shadow on the flyout. |
| `onCloseAutoFocus` | `(event: Event) => void` | no |  | Runs before focus leaves the closing flyout. `preventDefault()` stops focus returning to the trigger: it stays where the handler moved it, or goes nowhere when the handler did not move it. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | no |  | Runs when Escape asks to close the flyout. `preventDefault()` keeps it open. |
| `onFocusOutside` | `(event: CustomEvent) => void` | no |  | Accepted for compatibility with the Radix-based Flyout. Never called: focus leaving the flyout does not close it. |
| `onInteractOutside` | `(event: CustomEvent) => void` | no |  | Runs on a press outside the flyout; focus moving out does not call it. `preventDefault()` keeps it open when `closeOnInteractOutside` is set. `event.target` is the element that was pressed. |
| `onOpenAutoFocus` | `(event: Event) => void` | no |  | Runs before focus moves into the flyout. `preventDefault()` keeps focus where the handler left it. |
| `onPointerDownOutside` | `(event: CustomEvent) => void` | no |  | Runs on a press outside the flyout, before `onInteractOutside`. `event.target` is the element that was pressed. |
| `showOverlay` | `boolean` | no | `false` |  |
| `size` | `'default' \| 'narrow' \| 'wide' \| 'widest'` | no | `'default'` |  |
| `strategy` | `'relative' \| 'absolute' \| 'fixed'` | no | `'relative'` |  |
| `type` | `'default' \| 'inline'` | no | `'default'` |  |
| `width` | `string` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

### Flyout.Element

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `alignItems` | `'start' \| 'center' \| 'end' \| 'stretch'` | no |  |  |
| `children` | `React.ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `display` | `string` | no |  |  |
| `fillHeight` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no |  |  |
| `grow` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `isOverflowScroll` | `boolean` | no |  |  |
| `isResponsive` | `boolean` | no |  |  |
| `justifyContent` | `'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'start' \| 'end' \| 'left' \| 'right'` | no |  |  |
| `maxHeight` | `string` | no |  |  |
| `maxWidth` | `string` | no |  |  |
| `minHeight` | `string` | no |  |  |
| `minWidth` | `string` | no |  |  |
| `overflow` | `string` | no |  |  |
| `shrink` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `type` | `'default' \| 'inline'` | no |  |  |
| `wrap` | `'nowrap' \| 'wrap' \| 'wrap-reverse'` | no |  |  |

### Flyout.Footer

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `alignItems` | `'start' \| 'center' \| 'end' \| 'stretch'` | no |  |  |
| `children` | `React.ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `display` | `string` | no |  |  |
| `fillHeight` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no |  |  |
| `grow` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `isOverflowScroll` | `boolean` | no |  |  |
| `isResponsive` | `boolean` | no |  |  |
| `maxHeight` | `string` | no |  |  |
| `maxWidth` | `string` | no |  |  |
| `minHeight` | `string` | no |  |  |
| `minWidth` | `string` | no |  |  |
| `overflow` | `string` | no |  |  |
| `shrink` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `type` | `'default' \| 'inline'` | no |  |  |
| `wrap` | `'nowrap' \| 'wrap' \| 'wrap-reverse'` | no |  |  |

### Flyout.Header

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `React.ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `description` | `string` | no |  |  |
| `display` | `string` | no |  |  |
| `fillHeight` | `boolean` | no |  |  |
| `grow` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `isOverflowScroll` | `boolean` | no |  |  |
| `isResponsive` | `boolean` | no |  |  |
| `maxHeight` | `string` | no |  |  |
| `maxWidth` | `string` | no |  |  |
| `minHeight` | `string` | no |  |  |
| `minWidth` | `string` | no |  |  |
| `overflow` | `string` | no |  |  |
| `showClose` | `boolean` | no | `true` |  |
| `showSeparator` | `boolean` | no | `true` |  |
| `shrink` | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| '6'` | no |  |  |
| `title` | `string` | no |  |  |
| `type` | `'default' \| 'inline'` | no |  |  |
| `wrap` | `'nowrap' \| 'wrap' \| 'wrap-reverse'` | no |  |  |

### Flyout.Trigger

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  | The content of the trigger. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type FlyoutSizeType = 'default' | 'narrow' | 'wide' | 'widest';

type FlyoutType = 'default' | 'inline';

type FlyoutStrategy = 'relative' | 'absolute' | 'fixed';

type FlyoutAlignmentType = 'start' | 'end';

type AlignItemsOptions = 'start' | 'center' | 'end' | 'stretch';

type GrowShrinkOptions = '0' | '1' | '2' | '3' | '4' | '5' | '6';

type JustifyContentOptions =
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
  | 'start'
  | 'end'
  | 'left'
  | 'right';

type WrapOptions = 'nowrap' | 'wrap' | 'wrap-reverse';

type FlyoutAlign = 'default' | 'top';

type GapOptions = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type Orientation = 'horizontal' | 'vertical';

type PaddingOptions = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type ButtonType = 'primary' | 'secondary' | 'empty' | 'danger';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type Alignment = 'center' | 'left';
```

## Data attributes

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `DialogTrigger` | `[data-slot="dialog-trigger"]` | `data-closed`, `data-disabled`, `data-open` |
| `DialogBackdrop` | `[data-slot="dialog-backdrop"]` | `data-closed`, `data-open`, `data-starting-style`, `data-ending-style` |
| `DialogContent` | `[data-slot="dialog-content"]` | `data-closed`, `data-presentation` (`dialog`, `sheet`), `data-open`, `data-starting-style`, `data-ending-style`, `data-keyboard` |
| `DialogClose` | `[data-slot="dialog-close"]` | `data-disabled`, `data-pending` |

`data-testid` values set by the component: `flyout-header-close-btn`, `flyout-header-separator`.

## Keyboard and accessibility

Keyboard, from the UI SDK `dialog` behaviour:

| Key | Does |
| --- | --- |
| Enter, Space | On the trigger, opens the dialog |
| Tab, Shift+Tab | Moves through the dialog's controls, staying inside while it's modal |
| Escape | Closes the topmost dialog and returns focus to its trigger |
| A trigger's shortcut | Opens its dialog from anywhere on the page |

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/dialog.md`.

- `Flyout.Trigger` renders a wrapper around your own control; put one focusable control inside it.
- `Flyout` is not modal by default (`modal` defaults to `false`): the page behind stays usable.

## Common mistakes

- The parts (`Flyout.Body`, `Flyout.Close`, `Flyout.CodeBlock`, `Flyout.Content`, `Flyout.Element`, `Flyout.Footer`, `Flyout.Header`, `Flyout.Trigger`) are properties of `Flyout`, not separate exports, and only work inside `<Flyout>`.
- Put content inside `Flyout.Body` > `Flyout.Element`; `Element` adds the padding.
- The title is the `title` prop of `Flyout.Header`.
- Use `strategy="fixed"` on `Flyout.Content` for a panel fixed to the viewport; the default is `relative`.
