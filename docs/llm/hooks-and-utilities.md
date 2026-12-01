# Hooks, functions and types

> Everything `@clickhouse/click-ui` exports that is not a component.

Import from `@clickhouse/click-ui`.

## Hooks

### useCUITheme

```ts
useCUITheme: () => CUIThemeType

type CUIThemeType = Pick<Theme, 'breakpoint' | 'global' | 'name' | 'sizes'>;

type Theme = typeof lightTheme;
```

### useInitialTheme

```ts
useInitialTheme: ({ defaultTheme, storageKey, attribute, }?: UseThemeParams) => { theme: ThemeName | null; mounted: boolean; }

interface UseThemeParams {
  defaultTheme?: ThemeName;
  storageKey?: string;
  attribute?: string;
}

type ThemeName = 'dark' | 'light';
```

### useIsTruncated

```ts
useIsTruncated: <E extends HTMLElement = HTMLElement>({ enabled, }?: UseIsTruncatedOptions) => UseIsTruncatedResult<E>

interface UseIsTruncatedOptions {
  /** Set `false` to skip measuring; `isTruncated` then stays `false`. Defaults to `true`. */
  enabled?: boolean;
}

interface UseIsTruncatedResult<E extends HTMLElement = HTMLElement> {
  /** Attach to the element that clips the text. */
  ref: RefCallback<E>;
  /** Whether the element's content is wider than the element. */
  isTruncated: boolean;
}
```

Tracks whether the element's text overflows its width, re-measuring on resize and content changes.

### usePortalContainer

```ts
usePortalContainer: () => PortalContainer

type PortalContainer = HTMLElement | null;
```

### useResolvedPortalContainer

```ts
useResolvedPortalContainer: (container?: PortalContainer) => PortalContainer

type PortalContainer = HTMLElement | null;
```

### useToast

```ts
useToast: () => ToastContextProps

interface ToastContextProps {
  createToast: (toast: ToastProps, align?: ToastAlignment) => void;
}

interface ToastProps extends Omit<HTMLAttributes<HTMLLIElement>, 'title' | 'id'> {
  /** Creating a toast with the id of one still showing updates it in place. Also the `id` of the toast element. */
  id?: string;
  type?: ToastType;
  /** Screen readers announce `foreground` (the default) at once and `background` at the next pause. */
  toastType?: 'foreground' | 'background';
  title: string;
  description?: ReactNode;
  /** Milliseconds before it closes; `Infinity` keeps it until dismissed. Defaults to the provider's `duration`. */
  duration?: number;
  /** Each action closes the toast when pressed. `altText` is only used as the list key. */
  actions?: readonly (ButtonProps & { altText: string })[];
  align?: ToastAlignment;
  /** Called with `false` when the user, an action or the timer closes the toast. */
  onOpenChange?: (open: boolean) => void;
  /** @deprecated Mount and unmount `Toast` instead. `false` hides a rendered `Toast`; `createToast` ignores it. */
  open?: boolean;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  defaultOpen?: boolean;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  forceMount?: true;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  onPause?: () => void;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  onResume?: () => void;
  // … truncated; see src/components/Toast/Toast.types.ts

type ToastType = 'danger' | 'warning' | 'default' | 'success';

interface ButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
  // TODO: The type prop ('primary' | 'secondary' | 'empty' | 'danger') shadows the native <button type="submit|reset|button"> attribute. Since type is destructured before ...delegated, consumers can never pass type="submit" for form submission. Consider renaming the visual variant prop to variant (consistent with the CSS class names button_primary etc.). This is a public API problem!
  /** The visual style variant of the button */
  type?: ButtonType;
  // TODO: A workaround to fix native prop shadowing by the `type` prop. Refactor in the next major update.
  /** Used for native button type attribute  */
  htmlType?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
  disabled?: boolean;
  label?: string;
  iconLeft?: IconName;
  iconRight?: IconName;
  align?: Alignment;
  fillWidth?: boolean;
  loading?: boolean;
  autoFocus?: boolean;
}

type ToastAlignment = 'start' | 'end';

type ToastSwipeEvent = CustomEvent<{
  originalEvent: PointerEvent;
  delta: { x: number; y: number };
}>;
```

## Functions

### createToast

```ts
createToast: (toast: ToastProps) => void

interface ToastProps extends Omit<HTMLAttributes<HTMLLIElement>, 'title' | 'id'> {
  /** Creating a toast with the id of one still showing updates it in place. Also the `id` of the toast element. */
  id?: string;
  type?: ToastType;
  /** Screen readers announce `foreground` (the default) at once and `background` at the next pause. */
  toastType?: 'foreground' | 'background';
  title: string;
  description?: ReactNode;
  /** Milliseconds before it closes; `Infinity` keeps it until dismissed. Defaults to the provider's `duration`. */
  duration?: number;
  /** Each action closes the toast when pressed. `altText` is only used as the list key. */
  actions?: readonly (ButtonProps & { altText: string })[];
  align?: ToastAlignment;
  /** Called with `false` when the user, an action or the timer closes the toast. */
  onOpenChange?: (open: boolean) => void;
  /** @deprecated Mount and unmount `Toast` instead. `false` hides a rendered `Toast`; `createToast` ignores it. */
  open?: boolean;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  defaultOpen?: boolean;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  forceMount?: true;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  onPause?: () => void;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  onResume?: () => void;
  // … truncated; see src/components/Toast/Toast.types.ts

type ToastType = 'danger' | 'warning' | 'default' | 'success';

interface ButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
  // TODO: The type prop ('primary' | 'secondary' | 'empty' | 'danger') shadows the native <button type="submit|reset|button"> attribute. Since type is destructured before ...delegated, consumers can never pass type="submit" for form submission. Consider renaming the visual variant prop to variant (consistent with the CSS class names button_primary etc.). This is a public API problem!
  /** The visual style variant of the button */
  type?: ButtonType;
  // TODO: A workaround to fix native prop shadowing by the `type` prop. Refactor in the next major update.
  /** Used for native button type attribute  */
  htmlType?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
  disabled?: boolean;
  label?: string;
  iconLeft?: IconName;
  iconRight?: IconName;
  align?: Alignment;
  fillWidth?: boolean;
  loading?: boolean;
  autoFocus?: boolean;
}

type ButtonType = 'primary' | 'secondary' | 'empty' | 'danger';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type Alignment = 'center' | 'left';

type ToastAlignment = 'start' | 'end';

type ToastSwipeEvent = CustomEvent<{
  originalEvent: PointerEvent;
  delta: { x: number; y: number };
}>;
```

### getAvailableThemeNames

```ts
getAvailableThemeNames: () => ThemeName[]

type ThemeName = 'dark' | 'light';
```

### getDefaultThemeName

```ts
getDefaultThemeName: () => ThemeName

type ThemeName = 'dark' | 'light';
```

### getFallbackThemeName

```ts
getFallbackThemeName: (theme: string | undefined) => ThemeName

type ThemeName = 'dark' | 'light';
```

### getPredefinedMonthsForDateRangePicker

```ts
getPredefinedMonthsForDateRangePicker: (numberOfMonths: number) => DateRange[]

interface DateRange {
  startDate: Date;
  endDate: Date;
}
```

### isValidThemeName

```ts
isValidThemeName: (theme: string | undefined) => theme is ThemeName

type ThemeName = 'dark' | 'light';
```

## Constants

### themes

```ts
themes: { dark: { click: { accordion: { sm: { icon: { size: { height: string; width: string; }; }; space: { gap: string; }; typography: { label: { default: string; hover: string; active: string; }; }; }; md: …
```

### THEMES

```ts
THEMES: Record<'Dark' | 'Light', ThemeName>
```

## Exported types

Import with `import type { … } from '@clickhouse/click-ui';`.

`AlertProps`, `AssetSize`, `AutoCompleteOptionListItem`, `AutoCompleteProps`, `AvatarProps`, `BadgeProps`, `BadgeState`, `BigStatProps`, `ButtonGroupProps`, `ButtonProps`, `ButtonType`, `CUIThemeType`, `CardAlignment`, `CardHorizontalProps`, `CardPrimaryProps`, `CardPromotionProps`, `CardSecondaryProps`, `CellProps`, `CheckboxMultiSelectProps`, `CheckboxProps`, `CheckboxVariants`, `CodeThemeType`, `ConfirmationDialogProps`, `ContainerProps`, `ContextMenuItemProps`, `ContextMenuProps`, `DatePickerProps`, `DateRange`, `DateRangePickerProps`, `DateTimeRangePickerProps`, `DialogContentProps`, `DialogProps`, `DialogTriggerProps`, `DropdownItemProps`, `EllipsisContentProps`, `FileTabStatusType`, `FlagName`, `FlagProps`, `FlyoutAlignmentType`, `FlyoutContentProps`, `FlyoutFooterProps`, `FlyoutHeaderProps`, `FlyoutProps`, `FlyoutSizeType`, `FlyoutStrategy`, `FlyoutTriggerProps`, `FlyoutType`, `FormContainerProps`, `GenericLabelProps`, `GridContainerProps`, `GridContextMenuItemProps`, `GridProps`, `HorizontalDirection`, `HoverCardProps`, `IconButtonProps`, `IconName`, `ImageName`, `InitCUIThemeScriptProps`, `LabelProps`, `LinkProps`, `LogoName`, `LogoProps`, `Menu`, `MobileLayoutProp`, `MultiAccordionProps`, `MultiSelectProps`, `NumberFieldProps`, `Orientation`, `PaginationPageNumberMode`, `PaginationProps`, `PanelProps`, `PasswordFieldProps`, `PopoverProps`, `PortalContainer`, `PortalProviderProps`, `ProgressBarProps`, `RadioGroupItemProps`, `RadioGroupProps`, `RadixDialogProps`, `RadixDialogTriggerProps`, `Rectangle`, `SearchFieldProps`, `SelectGroupOptionItem`, `SelectGroupProps`, `SelectItemProps`, `SelectOptionItem`, `SelectOptionListItem`, `SelectProps`, `SelectedRegion`, `SelectionAction`, `SelectionFocus`, `SelectionPos`, `SelectionType`, `SidebarCollapsibleItemProps`, `SidebarCollapsibleTitleProps`, `SidebarNavigationItemProps`, `SidebarNavigationTitleProps`, `SkeletonProps`, `SkeletonRectangleProps`, `SkeletonShape`, `SkeletonSize`, `SkeletonTextProps`, `SpacerProps`, `SplitButtonProps`, `States`, `TableColumnConfigProps`, `TableHeaderType`, `TableLoadingVariant`, `TableProps`, `TableRowType`, `TabsProps`, `TextAreaFieldProps`, `TextFieldProps`, `TextProps`, `TextTruncateEllipsisPosition`, `TextTruncateProps`, `Theme`, `ThemeName`, `Timezone`, `TitleProps`, `ToastProps`, `TooltipContentProps`, `TooltipProps`, `UseIsTruncatedOptions`, `UseIsTruncatedResult`, `UseThemeParams`, `VerticalStepProps`, `VerticalStepperProps`
