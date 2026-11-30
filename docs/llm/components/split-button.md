# SplitButton

> A button with a main action and an attached menu of related actions.

- Import: `import { SplitButton } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/SplitButton`
- Family: Buttons (Storybook `Buttons/SplitButton`)
- Source: `src/components/SplitButton/SplitButton.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/menu`
- Renders these Click UI components: [Dropdown](./dropdown.md)

## Usage

```tsx
import { SplitButton } from '@clickhouse/click-ui';

export const Example = () => (
  <SplitButton
    type="primary"
    menu={[
      { label: 'Save as draft', onClick: () => console.log('draft') },
      { label: 'Save and close', onClick: () => console.log('close') },
    ]}
    onClick={() => console.log('save')}
  >
    Save
  </SplitButton>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `menu` | `readonly Menu[]` | yes |  |  |
| `dir` | `'ltr' \| 'rtl'` | no |  | Reading direction of the menu. Defaults to the direction of the surrounding text. |
| `disabled` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no |  |  |
| `htmlType` | `'button' \| 'reset' \| 'submit'` | no |  | Used for native button type attribute on the primary action button. |
| `icon` | `IconName` | no |  |  |
| `iconDir` | `'start' \| 'end'` | no | `'start'` |  |
| `menuLabel` | `string` | no | `'More options'` | Accessible name of the button that opens the menu. Defaults to `More options`. |
| `side` | `'top' \| 'bottom'` | no |  |  |
| `type` | `'primary' \| 'secondary'` | no | `'primary'` | The visual style variant of the button. |
| `defaultOpen` | `boolean` | no |  | Whether the menu starts open, when uncontrolled. Inherited from the UI SDK part. |
| `modal` | `'pointer' \| boolean` | no |  | `"pointer"`: an outside press only closes the menu. `true`: also locks scroll, traps focus and makes the rest of the page inert. `false`: outside presses reach what they hit. Inherited from the UI SDK part. |
| `onOpenChange` | `((open: boolean, details: ChangeDetails<MenuOpenChangeReason>) => void)` | no |  | Runs when the menu wants to open or close. `details.reason` says why, and `details.cancel()` stops it. Inherited from the UI SDK part. |
| `open` | `boolean` | no |  | Whether the menu is open. Pass it to control the menu. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type ButtonType = 'primary' | 'secondary';

type Menu = SubMenu | MenuGroup | MenuItem;

type SubMenu = Omit<MenuItem, 'type' | 'items'> & {
  items: readonly (MenuGroup | MenuItem)[];
  type: 'sub-menu';
};

type MenuItem = {
  icon?: IconName;
  iconDir?: HorizontalDirection;
  label: ReactNode;
  type?: 'item';
  items?: never;
} & Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'>;

type MenuGroup = {
  icon?: never;
  iconDir?: never;
  label?: never;
  type: 'group';
  items: readonly (MenuItem | SubMenu)[];
};

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type HorizontalDirection = 'start' | 'end';
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/SplitButton/SplitButton.module.css`), so they are present on the rendered elements:

- `data-disabled`

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `MenuTrigger` | `[data-slot="menu-trigger"]` | `data-closed`, `data-open` |

`data-testid` values set by the component: `split-button-dropdown`.

## Keyboard and accessibility

Keyboard, from the tested behaviour of the UI SDK `menu` behaviour:

- ArrowDown and ArrowUp move between items, skipping separators and labels.
- ArrowDown and ArrowUp skip items the page hides.
- Disabled items are focusable.
- Focus wraps at both ends.
- Home and End move to the first and last items.
- Typing a character moves to the next item that starts with it.
- Typing several characters quickly matches the whole prefix.

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/menu.md`.

## Common mistakes

- The main label is the children; the menu is the `menu` array, not `Dropdown` parts.
- `type` is the visual variant (`primary` or `secondary`); the native button type is `htmlType`.
- A menu entry is `{ label, onClick, icon? }`; `{ type: 'group', items }` groups entries and `{ type: 'sub-menu', label, items }` nests them.
