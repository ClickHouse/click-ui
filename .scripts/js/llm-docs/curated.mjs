// The hand-written part of the agent docs: one purpose line per component,
// usage examples where a story's args do not make a useful one, and the
// mistakes and accessibility notes that cannot be read from the types.
//
// The generator keeps this file honest:
//   - a public component without a `purpose` fails the run;
//   - an entry for a name that is no longer public fails the run;
//   - every `example` is type-checked against the current source.
//
// Entry shape:
//   purpose        one line, shown in llms.txt and at the top of the page
//   example        a complete .tsx module (optional; otherwise built from the story args)
//   usage          extra paragraphs under the example (optional)
//   accessibility  bullet points Click UI adds on top of the UI SDK behaviour (optional)
//   mistakes       bullet points (optional; prop-derived ones are added automatically)

const alertExample = name => `
import { ${name} } from '@clickhouse/click-ui';

export const Example = () => (
  <${name}
    title="Backup"
    text="The last backup finished 2 hours ago."
  />
);
`;

const alertMistakes = [
  'The message goes in `text`, not in children.',
  '`dismissible` only shows the close button; hide the alert yourself in `onDismiss`.',
];

const fieldMistakes = [
  'The field is controlled: pass `value` and update it in `onChange`.',
  'Give every field a `label`. For a field without a visible label pass `aria-label`; `placeholder` is not a label.',
];

const selectMistakes = [
  'The change callback is `onSelect`, not `onChange`.',
  'Pass the options either as the `options` prop or as `Item` children, never both.',
  'Every option needs a unique `value`; the visible text is the `label` (in `options`) or the children (of an `Item`).',
];

export const components = {
  Accordion: {
    purpose: 'A single collapsible section with a title that shows or hides its content.',
    example: `
import { Accordion, Text } from '@clickhouse/click-ui';

export const Example = () => (
  <Accordion title="Advanced settings">
    <Text>Shown when the section is open.</Text>
  </Accordion>
);
`,
    mistakes: [
      'For several sections that open one at a time, use `MultiAccordion`, not a stack of `Accordion`.',
    ],
  },
  Alert: {
    purpose: 'An inline message with a state (neutral, success, warning, danger, info).',
    mistakes: alertMistakes,
  },
  AutoComplete: {
    purpose:
      'A text input that filters a list of options as the user types and selects one.',
    example: `
import { AutoComplete } from '@clickhouse/click-ui';
import { useState } from 'react';

const options = [
  { value: 'eu-west-1', label: 'Europe (Ireland)' },
  { value: 'us-east-1', label: 'US East (N. Virginia)' },
];

export const Example = () => {
  const [region, setRegion] = useState('');
  return (
    <AutoComplete
      label="Region"
      options={options}
      value={region}
      onSelect={setRegion}
    />
  );
};
`,
    mistakes: ['The change callback is `onSelect(value)`, not `onChange`.'],
  },
  Avatar: {
    purpose: "A user's image, or their initials when there is no image.",
    mistakes: [
      '`text` is required even with `src`: it is the fallback when the image fails.',
    ],
  },
  Badge: {
    purpose: 'A small label for a status, a count or a tag; optionally dismissible.',
    example: `
import { Badge } from '@clickhouse/click-ui';

export const Example = () => (
  <Badge
    text="Running"
    state="success"
  />
);
`,
    mistakes: [
      'The content goes in `text`, not in children.',
      '`dismissible` and `onClose` go together: TypeScript rejects one without the other.',
    ],
  },
  BigStat: {
    purpose: 'A large number or value with a label, for dashboards.',
  },
  Button: {
    purpose: 'A button with a text label, optional icons and a loading state.',
    example: `
import { Button } from '@clickhouse/click-ui';

export const Example = () => (
  <Button
    type="primary"
    label="Save changes"
    iconLeft="check"
    onClick={() => console.log('saved')}
  />
);
`,
    usage: [
      'To submit a form, set the native type with `htmlType`: `<Button label="Create" htmlType="submit" />`.',
    ],
    accessibility: [
      '`loading` disables the button and sets `aria-busy`.',
      '`disabled` sets both `disabled` and `aria-disabled="true"`.',
    ],
    mistakes: [
      'Pass the text as `label`. `children` is only rendered when `label` is not set, so `<Button label="A">B</Button>` shows "A".',
      '`type="submit"` is a type error. `type` is the visual variant; the native button type is `htmlType`, and it is not set by default, so a `Button` inside a `<form>` submits it unless you pass `htmlType="button"`.',
      '`iconLeft` and `iconRight` take an icon name (`IconName`), not an element.',
      'For a button with only an icon, use `IconButton` with an `aria-label`.',
    ],
  },
  ButtonGroup: {
    purpose: 'A row of joined toggle buttons for choosing one or several values.',
    example: `
import { ButtonGroup } from '@clickhouse/click-ui';
import { useState } from 'react';

const options = [
  { value: 'hour', label: 'Hour' },
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
];

export const Example = () => {
  const [selected, setSelected] = useState('day');
  return (
    <ButtonGroup
      options={options}
      selected={selected}
      onClick={value => setSelected(value)}
    />
  );
};
`,
    mistakes: [
      'It is a selection control, not a toolbar of unrelated actions: `onClick(value, selected)` reports the pressed option and the new selection.',
      'With `multiple`, `selected` is a `Set<string>`.',
    ],
  },
  CardHorizontal: {
    purpose:
      'A wide, optionally selectable card with an icon, title, description and badge.',
    example: `
import { CardHorizontal } from '@clickhouse/click-ui';

export const Example = () => (
  <CardHorizontal
    icon="database"
    title="Production"
    description="3 replicas, 16 GB each"
    badgeText="Active"
    badgeState="success"
  />
);
`,
  },
  CardPrimary: {
    purpose: 'A card with an icon, title, description and one call-to-action button.',
    example: `
import { CardPrimary } from '@clickhouse/click-ui';

export const Example = () => (
  <CardPrimary
    icon="building"
    title="Create a service"
    description="Start a new ClickHouse service in your organization."
    infoText="Get started"
    infoUrl="https://clickhouse.com"
  />
);
`,
    mistakes: [
      'The button is configured with `infoText` and `infoUrl` or `onButtonClick`; do not add your own button as children.',
    ],
  },
  CardPromotion: {
    purpose: 'A one-line promotional banner with an icon and a label.',
    example: `
import { CardPromotion } from '@clickhouse/click-ui';

export const Example = () => (
  <CardPromotion
    icon="star"
    label="Join us at the next ClickHouse meetup"
  />
);
`,
  },
  CardSecondary: {
    purpose:
      'A card with an icon, title, description, optional badge and a link at the bottom.',
    example: `
import { CardSecondary } from '@clickhouse/click-ui';

export const Example = () => (
  <CardSecondary
    icon="book"
    title="Documentation"
    description="Guides and reference for ClickHouse Cloud."
    infoText="Read the docs"
    infoUrl="https://clickhouse.com/docs"
  />
);
`,
  },
  Checkbox: {
    purpose: 'A checkbox with a label; supports an indeterminate state.',
    example: `
import { Checkbox } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [accepted, setAccepted] = useState(false);
  return (
    <Checkbox
      label="I accept the terms"
      checked={accepted}
      onCheckedChange={checked => setAccepted(checked === true)}
    />
  );
};
`,
    accessibility: [
      'The control is a `button` with `role="checkbox"`, not an `<input type="checkbox">`. In tests query it with `getByRole(\'checkbox\')`.',
      'Name the control with `label`, or with `aria-label` when there is no visible label.',
    ],
    mistakes: [
      'The change callback is `onCheckedChange(checked)`, not `onChange(event)`.',
      "`checked` can be `'indeterminate'`, so compare with `=== true` before storing it as a boolean.",
    ],
  },
  CheckboxMultiSelect: {
    purpose: 'A multi-select whose options show checkboxes.',
    example: `
import { CheckboxMultiSelect } from '@clickhouse/click-ui';
import { useState } from 'react';

const options = [
  { value: 'read', label: 'Read' },
  { value: 'write', label: 'Write' },
  { value: 'admin', label: 'Admin' },
];

export const Example = () => {
  const [roles, setRoles] = useState<string[]>(['read']);
  return (
    <CheckboxMultiSelect
      label="Roles"
      options={options}
      value={roles}
      onSelect={setRoles}
    />
  );
};
`,
    mistakes: selectMistakes,
  },
  ClickUIProvider: {
    purpose:
      'The required root provider: sets the theme and provides toasts and tooltip settings.',
    example: `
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
`,
    usage: [
      'The provider imports the design tokens and writes `data-cui-theme` on `<html>`. It already contains a `ToastProvider`, so `useToast` works anywhere inside it.',
      "In a Next.js App Router app the provider must be in a client component (`'use client'`).",
    ],
    mistakes: [
      "`theme` is required and is `'light'` or `'dark'`. The provider does not follow the system setting; the app owns the theme state.",
      'Render one provider at the root, not one per page or per component.',
      'Do not import any Click UI CSS file. The components import their own styles.',
    ],
  },
  CodeBlock: {
    purpose: 'Syntax-highlighted code with a copy button and optional line numbers.',
    example: `
import { CodeBlock } from '@clickhouse/click-ui';

export const Example = () => (
  <CodeBlock
    language="sql"
    showLineNumbers
  >
    {'SELECT count() FROM system.tables'}
  </CodeBlock>
);
`,
    mistakes: [
      "Children must be one string. Pass the code as `{'...'}` or a template literal, not as JSX elements.",
      'For code inside a sentence use `InlineCodeBlock`.',
    ],
  },
  ConfirmationDialog: {
    purpose:
      'A ready-made modal dialog that asks the user to confirm or cancel an action.',
    example: `
import { Button, ConfirmationDialog } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        type="danger"
        label="Delete service"
        onClick={() => setOpen(true)}
      />
      <ConfirmationDialog
        open={open}
        title="Delete service?"
        message="This cannot be undone."
        primaryActionType="danger"
        primaryActionLabel="Delete"
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      />
    </>
  );
};
`,
    mistakes: [
      'It is controlled only: there is no trigger part. Keep `open` in state and set it to `false` in `onConfirm` and `onCancel`.',
      'For any other dialog content, compose `Dialog` instead.',
    ],
  },
  Container: {
    purpose:
      'A flexbox layout box: direction, gap, padding and alignment from design tokens.',
    example: `
import { Button, Container } from '@clickhouse/click-ui';

export const Example = () => (
  <Container
    orientation="horizontal"
    gap="md"
    padding="lg"
    justifyContent="end"
  >
    <Button
      type="secondary"
      label="Cancel"
    />
    <Button label="Save" />
  </Container>
);
`,
    usage: [
      'Render another element with `component`: `<Container component="section">`. The props of that element are then accepted too.',
    ],
    mistakes: [
      "Use `Container` instead of a `div` with custom flex CSS. `gap` and `padding` take token sizes (`'sm'`, `'md'`, …), not CSS lengths.",
      '`orientation="horizontal"` is the default (a row). `fillWidth` defaults to `true`.',
      'For a CSS grid use `GridContainer`.',
    ],
  },
  ContextMenu: {
    purpose: 'A menu that opens on right-click (or long press) of its trigger area.',
    example: `
import { ContextMenu } from '@clickhouse/click-ui';

export const Example = () => (
  <ContextMenu>
    <ContextMenu.Trigger>
      <div>Right-click this row</div>
    </ContextMenu.Trigger>
    <ContextMenu.Content>
      <ContextMenu.Item
        icon="copy"
        onClick={() => console.log('copy')}
      >
        Copy
      </ContextMenu.Item>
      <ContextMenu.Item
        type="danger"
        onClick={() => console.log('delete')}
      >
        Delete
      </ContextMenu.Item>
    </ContextMenu.Content>
  </ContextMenu>
);
`,
    mistakes: [
      'A submenu is `ContextMenu.Sub` with a `ContextMenu.SubTrigger` and a `<ContextMenu.Content sub>` inside it.',
      'For a menu that opens from a button, use `Dropdown`.',
    ],
  },
  DangerAlert: {
    purpose: '`Alert` with `state="danger"` preset.',
    example: alertExample('DangerAlert'),
    mistakes: alertMistakes,
  },
  DateDetails: {
    purpose:
      'A relative date ("2 hours ago") that shows the exact date and time zones on hover.',
    example: `
import { DateDetails } from '@clickhouse/click-ui';

export const Example = () => <DateDetails date={new Date('2026-01-15T09:30:00Z')} />;
`,
  },
  DatePicker: {
    purpose: 'An input that opens a calendar to pick one date.',
    example: `
import { DatePicker } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [date, setDate] = useState<Date>();
  return (
    <DatePicker
      date={date}
      onSelectDate={setDate}
      placeholder="Pick a date"
    />
  );
};
`,
    mistakes: [
      'The value prop is `date` and the callback is `onSelectDate(date)`; there is no `value` or `onChange`.',
      'The value is a `Date`, not a string or a `dayjs` object.',
    ],
  },
  DateRangePicker: {
    purpose:
      'An input that opens a calendar to pick a start and end date, with optional presets.',
    example: `
import { DateRangePicker } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [range, setRange] = useState<{ start?: Date; end?: Date }>({});
  return (
    <DateRangePicker
      startDate={range.start}
      endDate={range.end}
      onSelectDateRange={(start, end) => setRange({ start, end })}
    />
  );
};
`,
    mistakes: [
      'The value is two props, `startDate` and `endDate`, and one callback, `onSelectDateRange(start, end)`.',
      'Build `predefinedDatesList` with `getPredefinedMonthsForDateRangePicker(n)`.',
    ],
  },
  DateTimeRangePicker: {
    purpose: 'A date range picker that also sets the start and end time.',
    example: `
import { DateTimeRangePicker } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [range, setRange] = useState<{ start?: Date; end?: Date }>({});
  return (
    <DateTimeRangePicker
      startDate={range.start}
      endDate={range.end}
      onSelectDateRange={(start, end) => setRange({ start, end })}
    />
  );
};
`,
    mistakes: [
      'The value is two props, `startDate` and `endDate`, and one callback, `onSelectDateRange(start, end)`.',
    ],
  },
  Dialog: {
    purpose:
      'A modal dialog composed from a trigger, content with a title, and close buttons.',
    example: `
import { Button, Container, Dialog, Text } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <Dialog.Trigger asChild>
        <Button label="Rename service" />
      </Dialog.Trigger>
      <Dialog.Content
        title="Rename service"
        showClose
      >
        <Text>The new name is visible to everyone in the organization.</Text>
        <Container
          justifyContent="end"
          gap="sm"
        >
          <Dialog.Close label="Cancel" />
          <Button
            label="Rename"
            onClick={() => setOpen(false)}
          />
        </Container>
      </Dialog.Content>
    </Dialog>
  );
};
`,
    usage: [
      'Uncontrolled also works: leave out `open` and `onOpenChange` and the trigger and `Dialog.Close` open and close it.',
    ],
    accessibility: [
      'Always pass `title` to `Dialog.Content`: it renders the heading that names the dialog.',
      '`showClose` adds the close button in the top corner.',
    ],
    mistakes: [
      'The heading is the `title` prop of `Dialog.Content`. There is no `Dialog.Title` or `Dialog.Header` part.',
      'Without `asChild`, `Dialog.Trigger` renders its own `<button>`; do not put a `Button` inside it. With `asChild`, pass exactly one element that forwards `ref` and props, such as `Button`.',
      '`Dialog.Close` is a `Button` (default label "Close", `type="secondary"`) that closes the dialog. An action button that should close it needs `onClick={() => setOpen(false)}`.',
      'A dialog that only confirms an action is `ConfirmationDialog`.',
    ],
  },
  Dropdown: {
    purpose: 'A menu of actions that opens from a trigger, with groups and submenus.',
    example: `
import { Button, Dropdown } from '@clickhouse/click-ui';

export const Example = () => (
  <Dropdown>
    <Dropdown.Trigger>
      <Button
        type="secondary"
        label="Actions"
        iconRight="chevron-down"
      />
    </Dropdown.Trigger>
    <Dropdown.Content>
      <Dropdown.Item
        icon="pencil"
        onClick={() => console.log('rename')}
      >
        Rename
      </Dropdown.Item>
      <Dropdown.Item
        type="danger"
        onClick={() => console.log('delete')}
      >
        Delete
      </Dropdown.Item>
    </Dropdown.Content>
  </Dropdown>
);
`,
    accessibility: [
      '`Dropdown.Trigger` renders a wrapper around your own control; put one focusable control (a `Button`, an `IconButton`) inside it.',
    ],
    mistakes: [
      'A submenu is `Dropdown.Sub` with `<Dropdown.Trigger sub>` and `<Dropdown.Content sub>` inside it.',
      'It is a menu of actions, not a form field. To pick a value use `Select`.',
      'To render an item as a link, use `<Dropdown.Item asChild><a href="…">…</a></Dropdown.Item>`.',
    ],
  },
  EllipsisContent: {
    purpose:
      'Deprecated: truncates one line of text with an ellipsis. Use `TextTruncate`.',
  },
  FileMultiUpload: {
    purpose:
      'A drop zone for several files that lists each file with its upload progress.',
    example: `
import { FileMultiUpload } from '@clickhouse/click-ui';
import { useState } from 'react';

type UploadFile = React.ComponentProps<typeof FileMultiUpload>['files'][number];

export const Example = () => {
  const [files, setFiles] = useState<UploadFile[]>([]);
  return (
    <FileMultiUpload
      title="Upload files"
      supportedFileTypes={['.csv', '.json']}
      files={files}
      onFileSelect={file => console.log('selected', file.name)}
      onFileRemove={id => setFiles(current => current.filter(file => file.id !== id))}
    />
  );
};
`,
    mistakes: [
      'The component does not upload anything. `onFileSelect(file)` gives you the `File`; you upload it and keep the `files` list (id, name, size, status, progress) up to date.',
    ],
  },
  FileTabElement: {
    purpose: 'A single fixed tab-shaped button for the start or end of a `FileTabs` bar.',
    example: `
import { FileTabElement } from '@clickhouse/click-ui';

export const Example = () => (
  <FileTabElement
    icon="home"
    aria-label="Home"
  />
);
`,
  },
  FileTabs: {
    purpose: 'A bar of closable, reorderable tabs for open files or queries.',
    example: `
import { FileTabs } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [tabs, setTabs] = useState(['query-1.sql', 'query-2.sql']);
  const [selected, setSelected] = useState(0);
  return (
    <FileTabs
      selectedIndex={selected}
      onSelect={setSelected}
      onClose={index => setTabs(current => current.filter((_, i) => i !== index))}
      onReorderTab={() => undefined}
    >
      {tabs.map((name, index) => (
        <FileTabs.Tab
          key={name}
          index={index}
          text={name}
          icon="code-in-square"
        />
      ))}
    </FileTabs>
  );
};
`,
    mistakes: [
      'Tabs are addressed by `index`, not by a value: pass `index` to every `FileTabs.Tab` and keep `selectedIndex` in state.',
      '`onSelect`, `onClose` and `onReorderTab` are all required.',
      'To switch between views of one page use `Tabs`.',
    ],
  },
  FileUpload: {
    purpose: 'A drop zone for one file, with progress, success and failure states.',
    example: `
import { FileUpload } from '@clickhouse/click-ui';

export const Example = () => (
  <FileUpload
    title="Upload a CSV file"
    supportedFileTypes={['.csv']}
    onFileSelect={file => console.log('selected', file.name)}
  />
);
`,
    mistakes: [
      'The component does not upload anything. Upload the `File` from `onFileSelect` yourself and drive `showProgress`, `progress` and `showSuccess`.',
    ],
  },
  Flags: {
    purpose: 'A country flag image, by name.',
    example: `
import { Flags } from '@clickhouse/click-ui';

export const Example = () => (
  <Flags
    name="united-states"
    size="md"
  />
);
`,
    mistakes: [
      'The export is `Flags` (plural), and it renders one flag. `name` is kebab-case; the valid names are in `asset-names.md`.',
    ],
  },
  Flyout: {
    purpose:
      'A side panel that slides in from the edge of the page, with header, body and footer.',
    example: `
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
`,
    accessibility: [
      '`Flyout.Trigger` renders a wrapper around your own control; put one focusable control inside it.',
      '`Flyout` is not modal by default (`modal` defaults to `false`): the page behind stays usable.',
    ],
    mistakes: [
      'Put content inside `Flyout.Body` > `Flyout.Element`; `Element` adds the padding.',
      'The title is the `title` prop of `Flyout.Header`.',
      'Use `strategy="fixed"` on `Flyout.Content` for a panel fixed to the viewport; the default is `relative`.',
    ],
  },
  FormContainer: {
    purpose: 'Adds a label and an error message around a custom form control.',
    example: `
import { FormContainer } from '@clickhouse/click-ui';

export const Example = () => (
  <FormContainer
    htmlFor="timezone"
    label="Time zone"
  >
    <select id="timezone">
      <option value="utc">UTC</option>
    </select>
  </FormContainer>
);
`,
    mistakes: [
      '`htmlFor` must match the `id` of the control inside.',
      'Click UI fields (`TextField`, `Select`, …) already have `label` and `error`; do not wrap them.',
    ],
  },
  FullWidthTabs: {
    purpose: 'Tabs whose triggers share the full width of the container equally.',
    example: `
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
`,
    mistakes: [
      'Same parts and props as `Tabs`. Each `Trigger` and its `Content` share a `value`.',
    ],
  },
  GenericLabel: {
    purpose: 'A plain `<label>` with Click UI text styles, for checkbox-like controls.',
    example: `
import { GenericLabel } from '@clickhouse/click-ui';

export const Example = () => (
  <>
    <input
      id="subscribe"
      type="checkbox"
    />
    <GenericLabel htmlFor="subscribe">Subscribe to updates</GenericLabel>
  </>
);
`,
    mistakes: [
      'For the label above a field use `Label`, or the `label` prop of the field.',
    ],
  },
  Grid: {
    purpose:
      'A virtualized spreadsheet-like data grid with cell selection, copy and column resize.',
    example: `
import { Grid } from '@clickhouse/click-ui';
import type { CellProps } from '@clickhouse/click-ui';

const Cell: CellProps = ({ type, rowIndex, columnIndex, isScrolling, width, ...props }) => (
  <div {...props}>{type === 'header-cell' ? \`Column \${columnIndex}\` : \`\${rowIndex}:\${columnIndex}\`}</div>
);

export const Example = () => (
  <div style={{ height: 300 }}>
    <Grid
      cell={Cell}
      rowCount={100}
      columnCount={5}
      columnWidth={() => 120}
    />
  </div>
);
`,
    usage: [
      "The grid fills its parent, so the parent needs a height. `cell` is one component that renders both header cells (`type === 'header-cell'`) and body cells.",
    ],
    mistakes: [
      'For a normal table of records with sorting and row actions use `Table`. `Grid` is for large, spreadsheet-like data.',
      'Spread the remaining props onto the cell element; they carry the selection and focus attributes.',
    ],
  },
  GridContainer: {
    purpose: 'A CSS grid layout box with token-based gaps.',
    example: `
import { GridContainer, Panel } from '@clickhouse/click-ui';

export const Example = () => (
  <GridContainer
    gridTemplateColumns="repeat(3, 1fr)"
    gap="md"
  >
    <Panel hasBorder>One</Panel>
    <Panel hasBorder>Two</Panel>
    <Panel hasBorder>Three</Panel>
  </GridContainer>
);
`,
    mistakes: [
      '`gap`, `rowGap` and `columnGap` take token sizes; the `gridTemplate*` props take CSS values.',
    ],
  },
  HoverCard: {
    purpose: 'A card of extra detail that opens when the pointer rests on its trigger.',
    example: `
import { HoverCard, Link, Text } from '@clickhouse/click-ui';

export const Example = () => (
  <HoverCard>
    <HoverCard.Trigger>
      <Link href="https://clickhouse.com">ClickHouse</Link>
    </HoverCard.Trigger>
    <HoverCard.Content showArrow>
      <Text>An open-source column-oriented database.</Text>
    </HoverCard.Content>
  </HoverCard>
);
`,
    mistakes: [
      'It opens on hover, so it must not be the only way to reach its content. For content opened by a press use `Popover`.',
      'For a short text hint use `Tooltip`.',
    ],
  },
  Icon: {
    purpose: 'An icon, logo or flag from the Click UI set, by name.',
    example: `
import { Icon } from '@clickhouse/click-ui';

export const Example = () => (
  <Icon
    name="check"
    size="md"
    aria-hidden
  />
);
`,
    accessibility: [
      'Add `aria-hidden` when the icon sits next to text that says the same thing. An icon that stands alone needs `aria-label`.',
    ],
    mistakes: [
      '`name` must be one of the names in the `IconName`, `LogoName` or `FlagName` types, all listed in `asset-names.md` next to the component pages. Names are kebab-case. Do not invent names; a wrong one is a type error.',
      "`size` is a token (`'xs'` to `'xxl'`), not pixels.",
      'Do not import SVG files or another icon library for icons that exist here.',
    ],
  },
  IconButton: {
    purpose: 'A button that shows only an icon.',
    example: `
import { IconButton } from '@clickhouse/click-ui';

export const Example = () => (
  <IconButton
    icon="trash"
    type="ghost"
    aria-label="Delete row"
    onClick={() => console.log('delete')}
  />
);
`,
    accessibility: [
      'Always pass `aria-label`. Without it the accessible name falls back to the icon name, which is rarely a useful label.',
    ],
    mistakes: [
      '`type` is the visual variant (`primary`, `secondary`, `ghost`, `danger`, `info`); the native button type is `htmlType` (default `button`).',
      'The icon goes in `icon` (a name), not in children.',
    ],
  },
  InfoAlert: {
    purpose: '`Alert` with `state="info"` preset.',
    example: alertExample('InfoAlert'),
    mistakes: alertMistakes,
  },
  InitCUIThemeScript: {
    purpose:
      'An inline script for `<head>` that applies the saved theme before React hydrates.',
    example: `
import { InitCUIThemeScript } from '@clickhouse/click-ui';

export const Head = () => (
  <head>
    <InitCUIThemeScript defaultTheme="light" />
  </head>
);
`,
    usage: [
      'Used with server rendering to avoid a flash of the wrong theme. It reads the theme that `ClickUIProvider` saved in `localStorage` (`persistTheme`).',
    ],
    mistakes: [
      'Render it in `<head>`, not inside `ClickUIProvider`. Use the same `storageKey` in both if you change it.',
      'Under a Content Security Policy, pass the request `nonce`.',
    ],
  },
  InlineCodeBlock: {
    purpose: 'Code formatting for a few words inside a sentence.',
  },
  InputWrapper: {
    purpose:
      'The label, border and error frame the text fields use; for building a custom field.',
    example: `
import { InputWrapper } from '@clickhouse/click-ui';

export const Example = () => (
  <InputWrapper
    id="api-key"
    label="API key"
  >
    <input id="api-key" />
  </InputWrapper>
);
`,
    mistakes: [
      'Prefer `TextField`, `NumberField`, `PasswordField`, `SearchField` or `TextAreaField`; use this only when none of them fits.',
      '`id` must match the `id` of the control inside, because the label points at it.',
    ],
  },
  Label: {
    purpose: 'The label above or beside a form field.',
    example: `
import { Label } from '@clickhouse/click-ui';

export const Example = () => (
  <>
    <Label htmlFor="project-name">Project name</Label>
    <input id="project-name" />
  </>
);
`,
    mistakes: [
      'Click UI fields render their own label from the `label` prop; do not add a second `Label`.',
    ],
  },
  Link: {
    purpose: 'A text link, optionally with an icon; can render as a router link.',
    usage: [
      'Render a router link with `component`: `<Link component={RouterLink} to="/settings">Settings</Link>`. The props of that component are then accepted.',
    ],
    mistakes: [
      'Without `href` (or a `component` that navigates) it is not keyboard reachable. For an action use `Button` with `type="empty"`.',
    ],
  },
  Logo: {
    purpose: 'A product or company logo, by name.',
    example: `
import { Logo } from '@clickhouse/click-ui';

export const Example = () => (
  <Logo
    name="clickhouse"
    size="lg"
  />
);
`,
    mistakes: [
      '`name` must be one of `LogoName`. `theme` picks the light or dark artwork and defaults to the active theme.',
    ],
  },
  MultiAccordion: {
    purpose: 'A group of collapsible sections; one or several can be open.',
    example: `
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
`,
    mistakes: [
      '`type` is required. With `type="single"`, `value` is a string; with `type="multiple"` it is a string array.',
      'With `type="single"`, the open section can only be closed again when `collapsible` is set.',
    ],
  },
  MultiSelect: {
    purpose: 'A select for choosing several options, shown as removable badges.',
    example: `
import { MultiSelect } from '@clickhouse/click-ui';
import { useState } from 'react';

const options = [
  { value: 'aws', label: 'AWS' },
  { value: 'gcp', label: 'Google Cloud' },
  { value: 'azure', label: 'Azure' },
];

export const Example = () => {
  const [providers, setProviders] = useState<string[]>([]);
  return (
    <MultiSelect
      label="Cloud providers"
      options={options}
      value={providers}
      onSelect={setProviders}
    />
  );
};
`,
    mistakes: [
      ...selectMistakes,
      '`value` and the argument of `onSelect` are string arrays.',
    ],
  },
  NumberField: {
    purpose: 'A number input with a label, error message and optional stepper controls.',
    example: `
import { NumberField } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [replicas, setReplicas] = useState('3');
  return (
    <NumberField
      label="Replicas"
      value={replicas}
      onChange={setReplicas}
      min={1}
      max={10}
    />
  );
};
`,
    mistakes: [
      ...fieldMistakes,
      '`onChange` reports a string, also for numbers. Keep the string in state and convert with `Number()` where you use it.',
    ],
  },
  Pagination: {
    purpose:
      'Page navigation with previous and next buttons, a page input and a page-size select.',
    example: `
import { Pagination } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  return (
    <Pagination
      currentPage={page}
      totalPages={12}
      onChange={setPage}
      pageSize={pageSize}
      maxRowsPerPageList={[25, 50, 100]}
      onPageSizeChange={setPageSize}
      rowCount={290}
    />
  );
};
`,
    mistakes: [
      '`currentPage` starts at 1.',
      '`onChange(pageNumber)` reports a number, not an event.',
      'It does not slice data. Fetch or slice the rows for the current page yourself.',
    ],
  },
  Panel: {
    purpose: 'A surface with a background, optional border and shadow, and padding.',
    example: `
import { Panel, Text, Title } from '@clickhouse/click-ui';

export const Example = () => (
  <Panel
    hasBorder
    orientation="vertical"
    alignItems="start"
    padding="md"
    gap="sm"
  >
    <Title type="h3">Usage</Title>
    <Text color="muted">12 GB of 50 GB</Text>
  </Panel>
);
`,
    mistakes: [
      '`orientation` defaults to `horizontal` and `alignItems` to `center`; set both for a normal stacked card.',
    ],
  },
  PasswordField: {
    purpose: 'A password input with a label, error message and a show or hide button.',
    example: `
import { PasswordField } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [password, setPassword] = useState('');
  return (
    <PasswordField
      label="Password"
      value={password}
      onChange={setPassword}
    />
  );
};
`,
    mistakes: fieldMistakes,
  },
  Popover: {
    purpose: 'A floating panel of content that opens when its trigger is pressed.',
    example: `
import { Button, Popover, Text } from '@clickhouse/click-ui';

export const Example = () => (
  <Popover>
    <Popover.Trigger asChild>
      <Button
        type="secondary"
        label="Filters"
      />
    </Popover.Trigger>
    <Popover.Content
      showArrow
      showClose
    >
      <Text>Filter options go here.</Text>
    </Popover.Content>
  </Popover>
);
`,
    accessibility: [
      'Without `asChild`, `Popover.Trigger` wraps its children in a `div` that becomes the trigger. With `asChild`, the single child is the trigger and must be focusable and forward `ref` and props (a `Button` or `IconButton` does).',
    ],
    mistakes: [
      'For a list of actions use `Dropdown`; for a text hint use `Tooltip`; for a task that blocks the page use `Dialog`.',
    ],
  },
  PortalProvider: {
    purpose:
      'Sets the element that dialogs, popovers, menus and tooltips below it render into.',
    example: `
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
`,
    usage: [
      'Only needed when popups must stay inside one element, such as a shadow root, an iframe or a fullscreen element. Without it they render in place, in the top layer.',
    ],
  },
  ProfileIcon: {
    purpose: 'The user silhouette icon as a standalone component.',
    example: `
import { ProfileIcon } from '@clickhouse/click-ui';

export const Example = () => <ProfileIcon aria-hidden />;
`,
    mistakes: [
      'It is the same artwork as `<Icon name="user" />`; prefer `Icon`. For a person with a name or photo use `Avatar`.',
    ],
  },
  ProgressBar: {
    purpose:
      'A horizontal bar that shows the progress of a task, with a label and messages.',
    example: `
import { ProgressBar } from '@clickhouse/click-ui';

export const Example = () => (
  <ProgressBar
    label="Importing"
    progress={40}
  />
);
`,
    mistakes: [
      '`progress` is a percentage from 0 to 100.',
      'The prop is spelled `dismissable`; with it, `onCancel` runs when the close button is pressed.',
    ],
  },
  RadioGroup: {
    purpose: 'A group of radio buttons for choosing one option.',
    example: `
import { RadioGroup } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [plan, setPlan] = useState('basic');
  return (
    <RadioGroup
      label="Plan"
      value={plan}
      onValueChange={setPlan}
    >
      <RadioGroup.Item
        value="basic"
        label="Basic"
      />
      <RadioGroup.Item
        value="scale"
        label="Scale"
      />
    </RadioGroup>
  );
};
`,
    mistakes: [
      'The change callback is `onValueChange(value)`, not `onChange(event)`.',
      'The option text is the `label` prop of `RadioGroup.Item`, not its children.',
      'The options are laid out in a row by default; pass `inline={false}` to stack them.',
    ],
  },
  SearchField: {
    purpose: 'A search input with a search icon and a clear button.',
    example: `
import { SearchField } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [query, setQuery] = useState('');
  return (
    <SearchField
      aria-label="Search tables"
      placeholder="Search tables"
      value={query}
      onChange={setQuery}
    />
  );
};
`,
    mistakes: [
      'The field is controlled: pass `value` and update it in `onChange`.',
      'Without a visible `label`, pass `aria-label`; `placeholder` is not a label.',
      'It only reports the text. Filtering the list is up to you.',
    ],
  },
  Select: {
    purpose:
      'A dropdown for choosing one option, with optional search and option groups.',
    example: `
import { Select } from '@clickhouse/click-ui';
import { useState } from 'react';

const options = [
  { value: 'aws', label: 'AWS' },
  { value: 'gcp', label: 'Google Cloud' },
  { value: 'azure', label: 'Azure', disabled: true },
];

export const Example = () => {
  const [provider, setProvider] = useState('aws');
  return (
    <Select
      label="Cloud provider"
      options={options}
      value={provider}
      onSelect={setProvider}
    />
  );
};
`,
    usage: [
      'Options can also be children: `<Select.Item value="aws">AWS</Select.Item>`, grouped with `<Select.Group heading="Cloud">`. A group in `options` is `{ heading, options: [...] }`.',
    ],
    mistakes: [
      ...selectMistakes,
      'For several values use `MultiSelect` or `CheckboxMultiSelect`.',
      'It is not a native `<select>`: there is no `event.target.value`, and tests must open it and press an option.',
    ],
  },
  Separator: {
    purpose: 'A horizontal or vertical dividing line with token-sized space around it.',
    mistakes: ['`size` is required: it is the space around the line, not its thickness.'],
  },
  SidebarCollapsibleItem: {
    purpose: 'A sidebar row that expands to show nested navigation items.',
    example: `
import { SidebarCollapsibleItem, SidebarNavigationItem } from '@clickhouse/click-ui';

export const Example = () => (
  <SidebarCollapsibleItem
    label="Tables"
    icon="table"
  >
    <SidebarNavigationItem
      level={1}
      label={<a href="/tables/events">events</a>}
    />
  </SidebarCollapsibleItem>
);
`,
  },
  SidebarCollapsibleTitle: {
    purpose: 'A sidebar section heading that expands to show the items below it.',
    example: `
import { SidebarCollapsibleTitle, SidebarNavigationItem } from '@clickhouse/click-ui';

export const Example = () => (
  <SidebarCollapsibleTitle
    label="Queries"
    icon="code"
  >
    <SidebarNavigationItem label={<a href="/queries/1">Daily report</a>} />
  </SidebarCollapsibleTitle>
);
`,
  },
  SidebarNavigationItem: {
    purpose: 'One row in a sidebar navigation list.',
    example: `
import { SidebarNavigationItem } from '@clickhouse/click-ui';

export const Example = () => (
  <SidebarNavigationItem
    icon="code-in-square"
    label={<a href="/queries/untitled">Untitled query</a>}
    selected
  />
);
`,
    accessibility: [
      'The row itself is a `div`. Put the link or button in `label` so the item is reachable with the keyboard.',
    ],
  },
  SidebarNavigationTitle: {
    purpose: 'A sidebar section heading that is a button.',
    example: `
import { SidebarNavigationTitle } from '@clickhouse/click-ui';

export const Example = () => (
  <SidebarNavigationTitle
    icon="table"
    label="Tables"
    onClick={() => console.log('open tables')}
  />
);
`,
  },
  Skeleton: {
    purpose: 'A placeholder shown while content loads: lines of text or a rectangle.',
  },
  Spacer: {
    purpose: 'Empty vertical space of a token size between two elements.',
    mistakes: ['Inside a `Container` or `Panel`, prefer the `gap` prop.'],
  },
  SplitButton: {
    purpose: 'A button with a main action and an attached menu of related actions.',
    example: `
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
`,
    mistakes: [
      'The main label is the children; the menu is the `menu` array, not `Dropdown` parts.',
      '`type` is the visual variant (`primary` or `secondary`); the native button type is `htmlType`.',
      "A menu entry is `{ label, onClick, icon? }`; `{ type: 'group', items }` groups entries and `{ type: 'sub-menu', label, items }` nests them.",
    ],
  },
  SuccessAlert: {
    purpose: '`Alert` with `state="success"` preset.',
    example: alertExample('SuccessAlert'),
    mistakes: alertMistakes,
  },
  Switch: {
    purpose: 'An on/off toggle with a label.',
    example: `
import { Switch } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [enabled, setEnabled] = useState(false);
  return (
    <Switch
      label="Email notifications"
      checked={enabled}
      onCheckedChange={setEnabled}
    />
  );
};
`,
    accessibility: [
      'The control is a `button` with `role="switch"`. In tests query it with `getByRole(\'switch\')`.',
      'Name the control with `label`, or with `aria-label` when there is no visible label.',
    ],
    mistakes: [
      '`checked` is required: the switch is always controlled.',
      'The change callback is `onCheckedChange(checked)`, not `onChange(event)`.',
    ],
  },
  Table: {
    purpose:
      'A data table with sortable headers, row selection, row actions and a loading state.',
    example: `
import { Table } from '@clickhouse/click-ui';

const headers = [{ label: 'Name', isSortable: true }, { label: 'Region' }];

const rows = [
  { id: 'svc-1', items: [{ label: 'production' }, { label: 'eu-west-1' }] },
  { id: 'svc-2', items: [{ label: 'staging' }, { label: 'us-east-1' }] },
];

export const Example = () => (
  <Table
    headers={headers}
    rows={rows}
    onSort={(sortDir, header, index) => console.log(sortDir, header.label, index)}
  />
);
`,
    usage: [
      'Data goes in as props: `headers` describes the columns, and each row is `{ id, items }` with one `{ label }` cell per column. `label` can be any node.',
    ],
    mistakes: [
      'There are no `Table.Row` or `Table.Cell` parts and no children. Build the `headers` and `rows` arrays.',
      'Every row needs a stable `id`, and `items` must have one entry per header, in the same order.',
      'The table does not sort or page the rows. `onSort` reports the request; sort `rows` yourself and set `sortDir` on the header.',
      '`onSelect` only fires with `isSelectable`; keep `selectedIds` in state.',
    ],
  },
  Tabs: {
    purpose: 'Tabs that switch between panels of content.',
    example: `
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
`,
    mistakes: [
      'The list part is `Tabs.TriggersList` (not `Tabs.List`) and a tab is `Tabs.Trigger`. Each `Trigger` and its `Content` share a `value`.',
      'Name the tab list with `ariaLabel`.',
      'Without `value` or `defaultValue` no tab is selected at first; pass one of them.',
    ],
  },
  Text: {
    purpose: 'Body text with token sizes, weights and colors.',
    example: `
import { Text } from '@clickhouse/click-ui';

export const Example = () => (
  <Text
    size="md"
    color="muted"
  >
    Billing is calculated at the end of each month.
  </Text>
);
`,
    usage: [
      'It renders a `<p>` by default. Use `component="span"` for text inside another paragraph or a flex row.',
    ],
    mistakes: [
      'Use `Text` instead of a `p` or `span` with custom font CSS. For headings use `Title`.',
      '`color` is one of the listed names, not a CSS color.',
    ],
  },
  TextAreaField: {
    purpose: 'A multi-line text input with a label and error message.',
    example: `
import { TextAreaField } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [notes, setNotes] = useState('');
  return (
    <TextAreaField
      label="Notes"
      rows={4}
      value={notes}
      onChange={setNotes}
    />
  );
};
`,
    mistakes: fieldMistakes,
  },
  TextField: {
    purpose:
      'A single-line text input with a label, error message and optional clear button.',
    example: `
import { TextField } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [name, setName] = useState('');
  return (
    <TextField
      label="Service name"
      placeholder="production"
      value={name}
      onChange={setName}
      error={name.length > 30 ? 'Use 30 characters or fewer.' : undefined}
    />
  );
};
`,
    mistakes: [
      ...fieldMistakes,
      '`type` is limited to `text`, `email`, `tel` and `url`. Use `PasswordField`, `NumberField` or `SearchField` for the others.',
    ],
  },
  TextTruncate: {
    purpose:
      'Truncates one line of text at the end or in the middle and shows the full text in a tooltip.',
    example: `
import { TextTruncate } from '@clickhouse/click-ui';

export const Example = () => (
  <TextTruncate
    maxWidth="200px"
    ellipsisPosition="middle"
  >
    default.events_local_replicated_2026_01
  </TextTruncate>
);
`,
    mistakes: [
      'It only truncates when its width is limited, by `maxWidth` or by its parent.',
    ],
  },
  Title: {
    purpose: 'A heading (`h1` to `h6`) with token sizes.',
    example: `
import { Title } from '@clickhouse/click-ui';

export const Example = () => (
  <Title
    type="h2"
    size="lg"
  >
    Service settings
  </Title>
);
`,
    mistakes: [
      '`type` is required and is the heading level (the element); `size` is the visual size. Choose `type` for the document outline and `size` for the look.',
      'Titles have no margin. Add space with `Spacer` or a `Container` `gap`.',
    ],
  },
  Toast: {
    purpose:
      'A short notification that appears at the edge of the page and dismisses itself.',
    example: `
import { Button, useToast } from '@clickhouse/click-ui';

export const Example = () => {
  const { createToast } = useToast();
  return (
    <Button
      label="Save"
      onClick={() =>
        createToast({
          title: 'Settings saved',
          description: 'Your changes are live.',
          type: 'success',
        })
      }
    />
  );
};
`,
    usage: [
      'Show a toast by calling `createToast` from `useToast()` inside `ClickUIProvider`. Outside React (in a store or a fetch helper) import the standalone `createToast` from the package; it needs a mounted `ClickUIProvider` to show anything.',
    ],
    accessibility: [
      'Toasts are announced by the live region of the provider. Do not use a toast for an error the user must act on; show it next to the control instead.',
    ],
    mistakes: [
      'Do not render `<Toast>` yourself: it only works inside the toast region that the provider owns.',
      '`useToast` throws outside `ClickUIProvider`.',
      '`duration` is in milliseconds.',
    ],
  },
  ToastProvider: {
    purpose: 'The toast region. `ClickUIProvider` already renders one.',
    example: `
import { ClickUIProvider, Text } from '@clickhouse/click-ui';

export const App = () => (
  <ClickUIProvider
    theme="light"
    config={{ toast: { align: 'end', duration: 4000 } }}
  >
    <Text>Toasts created below use these settings.</Text>
  </ClickUIProvider>
);
`,
    mistakes: [
      'Do not add a `ToastProvider` inside `ClickUIProvider`; configure the built-in one with `config.toast`, as the example does.',
    ],
  },
  Tooltip: {
    purpose: 'A short text hint that appears when its trigger is hovered or focused.',
    example: `
import { IconButton, Tooltip } from '@clickhouse/click-ui';

export const Example = () => (
  <Tooltip>
    <Tooltip.Trigger asChild>
      <IconButton
        icon="copy"
        type="ghost"
        aria-label="Copy"
      />
    </Tooltip.Trigger>
    <Tooltip.Content
      side="top"
      showArrow
    >
      Copy to clipboard
    </Tooltip.Content>
  </Tooltip>
);
`,
    accessibility: [
      'The content has `role="tooltip"` and names or describes the trigger.',
      'The tooltip opens on hover and on keyboard focus. Without `asChild`, `Tooltip.Trigger` wraps its children in a `div`; put a focusable control inside it, or use `asChild` on one, so keyboard users can open the tooltip.',
    ],
    mistakes: [
      'The content is in the DOM while the tooltip is closed, hidden. In tests assert with `toBeVisible()`, not `toBeInTheDocument()`, and do not use `queryByText(...)` to check that it is closed.',
      'Tooltips hold text only. Interactive content goes in a `Popover`.',
      'The open delay is `delayDuration` (milliseconds), or `config.tooltip.delayDuration` on `ClickUIProvider` for all tooltips.',
    ],
  },
  VerticalStepper: {
    purpose: 'A vertical list of numbered or bulleted steps with a status each.',
    example: `
import { Text, VerticalStepper } from '@clickhouse/click-ui';

export const Example = () => (
  <VerticalStepper type="numbered">
    <VerticalStepper.Step
      label="Create a service"
      status="complete"
    >
      <Text>Done.</Text>
    </VerticalStepper.Step>
    <VerticalStepper.Step
      label="Load data"
      status="active"
      collapsed={false}
    >
      <Text>Upload a file or connect a source.</Text>
    </VerticalStepper.Step>
    <VerticalStepper.Step label="Run a query" />
  </VerticalStepper>
);
`,
    mistakes: [
      'The stepper keeps no state. Set `status` (`incomplete`, `active`, `complete`) and `collapsed` on each step yourself; a step is collapsed by default.',
    ],
  },
  WarningAlert: {
    purpose: '`Alert` with `state="warning"` preset.',
    example: alertExample('WarningAlert'),
    mistakes: alertMistakes,
  },
};

// Families for components that have no story of their own.
export const families = {
  ClickUIProvider: 'Setup',
  InitCUIThemeScript: 'Setup',
  PortalProvider: 'Setup',
  ToastProvider: 'Setup',
  InputWrapper: 'Forms',
};

// Order of the families in llms.txt; families not listed follow alphabetically.
export const familyOrder = ['Setup', 'Layout', 'Typography', 'Buttons', 'Forms'];

const isEventCallback = type => /^\(\s*(e|ev|evt|event)\??\s*:/.test(type);

// Mistakes that follow from the props of a component, so they are written once
// here instead of on every page.
export const derivedMistakes = component => {
  const mistakes = [];
  const all = [component, ...component.parts];
  const own = name =>
    component.props.find(prop => prop.name === name && prop.origin === 'click-ui');

  const onChange = own('onChange');
  if (onChange && onChange.type.startsWith('(') && !isEventCallback(onChange.type)) {
    mistakes.push(
      `\`onChange\` is called with the value, not with a DOM event: \`${onChange.type}\`. Write \`onChange={setValue}\`, not \`onChange={e => setValue(e.target.value)}\`.`
    );
  }
  const error = own('error');
  if (error && error.type === 'ReactNode') {
    mistakes.push(
      '`error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.'
    );
  }
  if (own('type') && own('htmlType') && !component.name.endsWith('Button')) {
    mistakes.push(
      '`type` is the visual variant; the native type attribute is `htmlType`.'
    );
  }
  for (const described of all) {
    const label = described === component ? '' : ` of \`${described.name}\``;
    const noEffect = described.props.filter(prop => prop.noEffect).map(prop => prop.name);
    if (noEffect.length > 0) {
      mistakes.push(
        `${noEffect.map(name => `\`${name}\``).join(', ')}${label} ${noEffect.length > 1 ? 'are' : 'is'} still accepted but ${noEffect.length > 1 ? 'have' : 'has'} no effect; the prop table says why. Do not pass ${noEffect.length > 1 ? 'them' : 'it'} in new code.`
      );
    }
    const deprecated = described.props
      .filter(prop => prop.deprecated !== undefined && !prop.noEffect)
      .map(prop => prop.name);
    if (deprecated.length > 0) {
      mistakes.push(
        `${deprecated.map(name => `\`${name}\``).join(', ')}${label} ${deprecated.length > 1 ? 'are' : 'is'} deprecated.`
      );
    }
  }
  if (component.parts.length > 0) {
    mistakes.push(
      `The parts (${component.parts.map(part => `\`${part.name}\``).join(', ')}) are properties of \`${component.name}\`, not separate exports, and only work inside \`<${component.name}>\`.`
    );
  }
  return mistakes;
};

export const setup = {
  summary:
    'Click UI (`@clickhouse/click-ui`) is the ClickHouse design system as a React component library: styled, themed (light and dark) components built on UI SDK behaviours, with design tokens exposed as `--click-*` CSS variables.',

  requirements: ({ pkg, sdkVersion }) => [
    `React and React DOM \`${pkg.peerDependencies.react}\`. React 18 is not supported.`,
    `\`dayjs\` \`${pkg.peerDependencies.dayjs}\` as a peer dependency (used by the date components). Install it if your package manager does not install peers.`,
    'A bundler that handles CSS Modules imported from `node_modules` (Vite and Next.js do). The package ships unbundled ESM and CJS with one `.module.css` per component.',
    'Next.js: add the package to `transpilePackages` in `next.config`, or the build fails with "Global CSS cannot be imported from within node_modules": `transpilePackages: [\'@clickhouse/click-ui\']`.',
    'No CSS import. Do not import a stylesheet from the package; each component imports its own styles and `ClickUIProvider` loads the tokens.',
    'Wrap the app in `ClickUIProvider` once, at the root. Components read the theme and the toast region from it.',
    `Behaviour (focus, keyboard, ARIA) comes from \`@ui-sdk/react\` ${sdkVersion}, a dependency of the package. Do not install or import it for Click UI components.`,
    'TypeScript types are included.',
  ],

  example: `
import { Button, ClickUIProvider, Container, Title } from '@clickhouse/click-ui';

export const App = () => (
  <ClickUIProvider theme="light">
    <Container
      orientation="vertical"
      gap="md"
      padding="lg"
    >
      <Title type="h1">Hello ClickHouse</Title>
      <Button
        label="Get started"
        onClick={() => console.log('clicked')}
      />
    </Container>
  </ClickUIProvider>
);
`,

  notes: [
    'Import everything from `@clickhouse/click-ui`. A per-component entry such as `@clickhouse/click-ui/Button` also exists for most components; each page says when.',
    "In the Next.js App Router, files that use Click UI components with state or event handlers need `'use client'`; put `ClickUIProvider` in a client component. To avoid a flash of the wrong theme with server rendering, see [InitCUIThemeScript]({base}components/init-cui-theme-script.md).",
  ],

  theming: [
    "Two themes: `'light'` and `'dark'`. The app owns the theme state and passes it to `<ClickUIProvider theme={theme}>`. The provider writes `data-cui-theme` on `<html>` and, with `persistTheme` (default), saves the theme in `localStorage`.",
    'Design tokens are CSS custom properties named `--click-*`, defined for both themes. In custom CSS use them for every color, space, radius, font and shadow: `color: var(--click-global-color-text-default);`.',
    'All Click UI styles are in one cascade layer named `clickui`, so any unlayered rule in the app overrides them without `!important`. A `className` passed to a component is applied to its main element.',
    'Read the current theme in a component with `useCUITheme()`.',
  ],

  rules: [
    'Use a Click UI component when one exists. Do not hand-write a button, input, select, dialog, menu, tooltip, tab list, table or toast. Check the component list below first.',
    'Lay out with `Container`, `GridContainer`, `Panel`, `Spacer` and `Separator` instead of custom flex or grid CSS. Their `gap` and `padding` props take token sizes.',
    'Write text with `Text` and `Title`, not raw `p`, `span` or `h*` with font CSS.',
    'When custom CSS is needed, use `var(--click-*)` tokens. Never write literal colors, font sizes or font families; they break the dark theme.',
    'Do not select on Click UI class names: they are hashed CSS Module classes and change between releases. Pass `className`, or select on the data attributes each page lists.',
    'Do not add Radix UI, `styled-components` or another component library to get behaviour Click UI already has.',
    'Read the page of a component before using it, and copy the prop names from its table. Do not guess props from other libraries.',
    'Icons: use `Icon` or the `icon`, `iconLeft`, `iconRight` props with a name from the `IconName` type. Look the name up in `asset-names.md`; do not guess it.',
    'Every form field needs a label (`label` prop or `aria-label`); every icon-only button needs `aria-label`.',
  ],

  mistakes: [
    '`Button` takes its text in `label`: `<Button label="Save" />`. `children` is only a fallback when `label` is not set.',
    '`Button`\'s `type` is the visual variant (`primary`, `secondary`, `empty`, `danger`). The native type is `htmlType`: `<Button label="Create" htmlType="submit" />`. The same holds for `IconButton` and `SplitButton`.',
    'Text fields call `onChange(value)`, not `onChange(event)`: `<TextField value={name} onChange={setName} />`. This holds for `TextField`, `NumberField`, `PasswordField`, `SearchField` and `TextAreaField`, and `onChange` is required.',
    '`Select`, `MultiSelect`, `CheckboxMultiSelect` and `AutoComplete` report changes through `onSelect(value)`. `Checkbox` and `Switch` use `onCheckedChange(checked)`. `RadioGroup` and `Tabs` use `onValueChange(value)`. `DatePicker` uses `onSelectDate(date)`.',
    '`error` takes the message to show (`error="Name is required"`), not a boolean with a separate message prop.',
    'Compound parts are properties of the root (`Dialog.Trigger`, `Select.Item`, `Tabs.TriggersList`), not separate imports, and there is no `Dialog.Title`: the title is a prop of `Dialog.Content`.',
    'Trigger parts wrap their children. `Dialog.Trigger` renders a `<button>`; `Popover.Trigger`, `Tooltip.Trigger`, `Dropdown.Trigger` and `Flyout.Trigger` render a wrapper element. Where a part has `asChild`, pass it with a single focusable child (a `Button`) to make that child the trigger.',
    "A tooltip's content is in the DOM while it is closed, hidden. In tests assert `toBeVisible()`, not `toBeInTheDocument()`.",
    '`Checkbox`, `Switch` and `RadioGroup.Item` are buttons with a role, not `<input>` elements. Query them by role and read state from `aria-checked`.',
    'Props that are still accepted but do nothing (most were options of the Radix-based version) are marked "No effect" in the prop tables. Do not pass them.',
    'Show a toast with `useToast().createToast({ title })`; do not render `<Toast>`.',
    '`Title` needs `type` (the heading level). `Separator` needs `size`. `MultiAccordion` needs `type`. `Switch` needs `checked`.',
  ],

  optional: ({ sdkVersion }) => [
    `UI SDK ${sdkVersion} docs, for the behaviour underneath (keyboard, focus, data attributes, tested behaviour): \`node_modules/@ui-sdk/react/docs/llms.txt\` and \`node_modules/@ui-sdk/react/docs/components/*.md\`. With a strict package manager layout the folder is under \`node_modules/@clickhouse/click-ui/node_modules/\`. Use Click UI's props, not UI SDK's: Click UI only passes on the ones its pages list.`,
    'Storybook with every component and state: https://clickhouse.design/click-ui',
    'Source and issues: https://github.com/ClickHouse/click-ui',
  ],

  consumerAgentsSnippet: [
    '## Click UI',
    '',
    'This app uses `@clickhouse/click-ui` for its UI.',
    '',
    '- Before writing or changing UI code, read `node_modules/@clickhouse/click-ui/docs/llm/llms.txt`, then the page in `node_modules/@clickhouse/click-ui/docs/llm/components/` of every component you use. These docs match the installed version; prefer them over what you remember.',
    '- Use Click UI components and `--click-*` design tokens instead of custom elements and CSS. Follow the "Rules" and "Common mistakes" sections of `llms.txt`.',
    '- After a change, run the type check: wrong prop names and values are type errors.',
  ],

  howBuilt: [
    'Public components: the value exports of `src/index.ts`.',
    'Props, required flags, defaults, deprecations and parts: the TypeScript types and the component implementations, read with the TypeScript compiler API.',
    'Families and, where no example is written by hand, the usage example: the `*.stories.tsx` files.',
    'Data attributes: the selectors in each `*.module.css`, plus the data attributes the UI SDK docs list for the parts a component renders.',
    'Keyboard tables: the UI SDK docs in `node_modules/@ui-sdk/react/docs/components/`.',
    'Purpose lines, hand-written examples, mistakes and accessibility notes: `.scripts/js/llm-docs/curated.mjs`.',
    'Every `tsx` block is extracted and type-checked against the source with the repository `tsconfig.json`. The generator fails if one does not compile, if a public component has no purpose line or example, or if a token named in the docs does not exist.',
    '`yarn generate:llm-docs --check` fails when the files on disk differ from what the source would generate.',
  ],
};
