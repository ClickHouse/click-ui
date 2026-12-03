import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { DropdownMenuProps } from '@radix-ui/react-dropdown-menu';
import { Dropdown } from '@/components/Dropdown';
import { GridCenter } from '@/components/GridCenter';
import { Button } from '@/components/Button';
import { Key } from 'react';

import type { DropdownItemProps } from '@/components/Dropdown';

interface DropdownExampleProps extends DropdownMenuProps {
  disabled?: boolean;
  showArrow?: boolean;
  side: 'top' | 'right' | 'left' | 'bottom';
  type: 'text' | 'button';
  itemCount: number;
}

const DropdownExample = ({
  showArrow,
  disabled,
  side,
  itemCount,
  ...props
}: DropdownExampleProps) => {
  const items = Array.from({ length: itemCount }, (_, i) => `Item ${i + 1}`);
  return (
    <GridCenter>
      <Dropdown {...props}>
        <Dropdown.Trigger disabled={disabled}>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content
          showArrow={showArrow}
          side={side}
        >
          <Dropdown.Group>
            <Dropdown.Item data-state="checked">Content0</Dropdown.Item>
          </Dropdown.Group>
          {items.map((item: string, index: Key | null | undefined) => (
            <Dropdown.Item key={index}>{item}</Dropdown.Item>
          ))}
          <Dropdown.Item icon="activity">Content1 long text content</Dropdown.Item>
          <Dropdown.Sub>
            <Dropdown.Trigger sub>Hover over</Dropdown.Trigger>
            <Dropdown.Content sub>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown.Sub>
          <Dropdown.Item
            icon="activity"
            iconDir="end"
          >
            Activity
          </Dropdown.Item>
          <Dropdown.Item disabled>Content3</Dropdown.Item>
          <Dropdown.Item type="danger">Delete content</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
      <Dropdown {...props}>
        <Dropdown.Trigger disabled={disabled}>
          <Button>Dropdown Trigger Button</Button>
        </Dropdown.Trigger>
        <Dropdown.Content
          showArrow={showArrow}
          side={side}
        >
          <Dropdown.Group>
            <Dropdown.Item>Content0</Dropdown.Item>
          </Dropdown.Group>
          <Dropdown.Item icon="activity">Content1 long text content</Dropdown.Item>
          <Dropdown.Sub>
            <Dropdown.Trigger sub>Hover over</Dropdown.Trigger>
            <Dropdown.Content sub>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
              <Dropdown.Item>SubContent0</Dropdown.Item>
              <Dropdown.Item>SubContent1</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown.Sub>
          <Dropdown.Item
            icon="activity"
            iconDir="end"
          >
            Content2
          </Dropdown.Item>
          <Dropdown.Item disabled>Content3</Dropdown.Item>
          <Dropdown.Item type="danger">Delete content</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </GridCenter>
  );
};

const meta: Meta<typeof DropdownExample> = {
  component: DropdownExample,
  subcomponents: {
    'Dropdown.Trigger': Dropdown.Trigger as React.ComponentType<unknown>,
    'Dropdown.Content': Dropdown.Content as React.ComponentType<unknown>,
    'Dropdown.Group': Dropdown.Group as React.ComponentType<unknown>,
    'Dropdown.Separator': Dropdown.Separator as React.ComponentType<unknown>,
    'Dropdown.Sub': Dropdown.Sub as React.ComponentType<unknown>,
    'Dropdown.Item': Dropdown.Item as React.ComponentType<DropdownItemProps>,
  },
  title: 'Display/Dropdown',
  tags: ['form-field', 'dropdown', 'autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    open: { control: 'inline-radio', options: [undefined, true, false] },
    defaultOpen: { control: 'boolean' },
    showArrow: { control: 'boolean' },
    side: { control: 'select', options: ['top', 'right', 'left', 'bottom'] },
    itemCount: {
      control: { type: 'number', min: 0, max: 100, step: 1 },
      description: 'Number of items to display',
    },
  },
};

export default meta;

type Story = StoryObj<typeof DropdownExample>;

export const Playground: Story = {
  args: {
    side: 'bottom',
    itemCount: 0,
  },
};

// Visual-regression story: renders the dropdown content open and inline (no
// collision repositioning) so the menu panel + item extension styles can be
// screenshotted deterministically.
export const OpenContent: Story = {
  render: () => (
    <div
      data-testid="dropdown-harness"
      style={{ padding: '2rem', paddingBottom: '6rem', minHeight: 480 }}
    >
      <Dropdown
        open
        modal={false}
      >
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content
          side="bottom"
          avoidCollisions={false}
        >
          <Dropdown.Group>
            <Dropdown.Item data-state="checked">Checked item</Dropdown.Item>
          </Dropdown.Group>
          <Dropdown.Item>Default item</Dropdown.Item>
          <Dropdown.Item icon="activity">Item with icon</Dropdown.Item>
          <Dropdown.Item
            icon="activity"
            iconDir="end"
          >
            Icon end
          </Dropdown.Item>
          <Dropdown.Item disabled>Disabled item</Dropdown.Item>
          <Dropdown.Item type="danger">Delete</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </div>
  ),
};

// Visual-regression story: menu items rendered as links through asChild, including a disabled one.
export const LinkItems: Story = {
  render: () => (
    <div
      data-testid="dropdown-harness"
      style={{ padding: '2rem', paddingBottom: '6rem', minHeight: 240 }}
    >
      <Dropdown
        open
        modal={false}
      >
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content
          side="bottom"
          avoidCollisions={false}
        >
          <Dropdown.Item asChild>
            <a href="https://clickhouse.com/docs">Link item</a>
          </Dropdown.Item>
          <Dropdown.Item
            asChild
            icon="activity"
          >
            <a href="https://clickhouse.com/docs">Link item with icon</a>
          </Dropdown.Item>
          <Dropdown.Item
            asChild
            disabled
          >
            <a href="https://clickhouse.com/docs">Disabled link item</a>
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </div>
  ),
};

export const OpenContentWithArrow: Story = {
  render: () => (
    <div
      data-testid="dropdown-harness"
      style={{ padding: '2rem', paddingBottom: '6rem', minHeight: 240 }}
    >
      <Dropdown
        open
        modal={false}
      >
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content
          side="bottom"
          showArrow
          avoidCollisions={false}
        >
          <Dropdown.Item>Default item</Dropdown.Item>
          <Dropdown.Item>Second item</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </div>
  ),
};

// Visual-regression story: isolates the Dropdown.Trigger so its width
// (fit-content) and :focus-visible outline can be screenshotted deterministically.
export const TriggerStandalone: Story = {
  render: () => (
    <div
      data-testid="dropdown-trigger-harness"
      style={{ padding: '2rem', minHeight: 120 }}
    >
      <Dropdown>
        <Dropdown.Trigger>Trigger text</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>Item</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </div>
  ),
};

// A menu whose item labels are too long for the panel. The first two items take the
// default truncation tooltip, which opens to the right so it does not cover the items
// above the hovered one; the third overrides it. The sub-trigger takes the same
// default through its own branch of Dropdown.Trigger.
export const TruncatedItems: Story = {
  render: () => (
    <div
      data-testid="dropdown-harness"
      style={{ padding: '2rem', paddingBottom: '6rem', minHeight: 240 }}
    >
      <Dropdown
        open
        modal={false}
      >
        <Dropdown.Trigger>Dropdown Trigger</Dropdown.Trigger>
        <Dropdown.Content
          side="bottom"
          avoidCollisions={false}
          style={{ width: 180 }}
        >
          <Dropdown.Item>A menu item label far too long for this panel</Dropdown.Item>
          <Dropdown.Item>
            Another menu item label far too long for this panel
          </Dropdown.Item>
          <Dropdown.Item tooltipProps={{ side: 'bottom' }}>
            A third label, too long again, opting out of the default
          </Dropdown.Item>
          <Dropdown.Sub>
            <Dropdown.Trigger sub>
              A sub menu trigger label far too long for this panel
            </Dropdown.Trigger>
            <Dropdown.Content sub>
              <Dropdown.Item>SubContent0</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown.Sub>
        </Dropdown.Content>
      </Dropdown>
    </div>
  ),
};

// Dropdown.Separator draws a line between menu items; here it sets the destructive
// action apart. It renders role="separator", which arrow-key navigation skips.
export const WithSeparator: Story = {
  decorators: [
    Story => (
      <div style={{ padding: '2rem', paddingBottom: '6rem', minHeight: 200 }}>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <Dropdown
      open
      modal={false}
    >
      <Dropdown.Trigger>Branch actions</Dropdown.Trigger>
      <Dropdown.Content
        side="bottom"
        align="start"
        avoidCollisions={false}
      >
        <Dropdown.Item icon="pencil">Rename branch</Dropdown.Item>
        <Dropdown.Item icon="copy">Copy branch ID</Dropdown.Item>
        <Dropdown.Separator />
        <Dropdown.Item
          type="danger"
          icon="trash"
        >
          Delete branch
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  ),
};
