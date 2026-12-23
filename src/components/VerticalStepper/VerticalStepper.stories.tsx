import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Text } from '@/components/Text';
import { VerticalStepper } from '@/components/VerticalStepper';

const meta: Meta<typeof VerticalStepper> = {
  component: VerticalStepper,
  subcomponents: {
    'VerticalStepper.Step': VerticalStepper.Step as React.ComponentType<unknown>,
  },
  title: 'Display/VerticalStepper',
  tags: ['spacer', 'autodocs'],
  decorators: [
    Story => (
      <div data-testid="vertical-stepper-harness">
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof VerticalStepper>;

export const Playground: Story = {
  args: {
    type: 'bulleted',
    size: 'md',
    children: (
      <>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 1"
          collapsed={false}
          status="complete"
        >
          <Text>Text Value 1</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 2"
          status="complete"
        >
          <Text>Text Value 2</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 3"
          status="active"
        >
          <Text>Text Value 3</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 4"
        >
          <Text>Text Value 4</Text>
        </VerticalStepper.Step>
      </>
    ),
  },
};

export const Numbered: Story = {
  args: {
    type: 'numbered',
    children: (
      <>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 1"
          collapsed={false}
          status="complete"
        >
          <Text>Text Value 1</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 2"
          status="complete"
        >
          <Text>Text Value 2</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 3"
          status="active"
        >
          <Text>Text Value 3</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 4"
        >
          <Text>Text Value 4</Text>
        </VerticalStepper.Step>
      </>
    ),
  },
};

export const Bulleted: Story = {
  args: {
    type: 'bulleted',
    children: (
      <>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 1"
          collapsed={false}
          status="complete"
        >
          <Text>Text Value 1</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 2"
          status="complete"
        >
          <Text>Text Value 2</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 3"
          status="active"
        >
          <Text>Text Value 3</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 4"
        >
          <Text>Text Value 4</Text>
        </VerticalStepper.Step>
      </>
    ),
  },
};

export const NumberedExpanded: Story = {
  args: {
    type: 'numbered',
    children: (
      <>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 1"
          collapsed={false}
          status="complete"
        >
          <Text>Text Value 1</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 2"
          collapsed={false}
          status="active"
        >
          <Text>Text Value 2</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 3"
          collapsed={false}
        >
          <Text>Text Value 3</Text>
        </VerticalStepper.Step>
      </>
    ),
  },
};

export const BulletedExpanded: Story = {
  args: {
    type: 'bulleted',
    children: (
      <>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 1"
          collapsed={false}
          status="complete"
        >
          <Text>Text Value 1</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 2"
          collapsed={false}
          status="active"
        >
          <Text>Text Value 2</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 3"
          collapsed={false}
        >
          <Text>Text Value 3</Text>
        </VerticalStepper.Step>
      </>
    ),
  },
};

export const NonInteractive: Story = {
  args: {
    type: 'bulleted',
    children: (
      <>
        <VerticalStepper.Step
          label="Label 1"
          status="complete"
        />
        <VerticalStepper.Step
          label="Label 2"
          status="active"
        >
          <Text>Steps without onClick render as plain text.</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step label="Label 3" />
      </>
    ),
  },
};

export const WrappedLabel: Story = {
  decorators: [
    Story => (
      <div style={{ maxWidth: '240px' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    type: 'numbered',
    children: (
      <>
        <VerticalStepper.Step
          onClick={fn()}
          label="Connect to the source database"
          status="complete"
        />
        <VerticalStepper.Step
          onClick={fn()}
          label="Choose the tables you want to replicate"
          status="active"
        >
          <Text>Text Value 2</Text>
        </VerticalStepper.Step>
      </>
    ),
  },
};

export const NumberedSmall: Story = {
  decorators: [
    Story => (
      <div style={{ maxWidth: '400px' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    type: 'numbered',
    size: 'sm',
    children: (
      <>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 1"
          status="complete"
        >
          <Text color="muted">Text Value 1</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 2"
          status="active"
        >
          <Text color="muted">
            Text Value 2, long enough to wrap onto a second line in a narrow column.
          </Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 3"
        >
          <Text color="muted">Text Value 3</Text>
        </VerticalStepper.Step>
      </>
    ),
  },
};

export const BulletedSmall: Story = {
  decorators: [
    Story => (
      <div style={{ maxWidth: '400px' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    type: 'bulleted',
    size: 'sm',
    children: (
      <>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 1"
          status="complete"
        >
          <Text color="muted">Text Value 1</Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 2"
          status="active"
        >
          <Text color="muted">
            Text Value 2, long enough to wrap onto a second line in a narrow column.
          </Text>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={fn()}
          label="Label 3"
        >
          <Text color="muted">Text Value 3</Text>
        </VerticalStepper.Step>
      </>
    ),
  },
};
