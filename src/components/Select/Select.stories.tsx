import { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';
import { selectOptions } from '@/components/Select/Select.fixtures';
import { Container } from '@/components/Container';
import { Text } from '@/components/Text';
import { Title } from '@/components/Title';
import { Panel } from '@/components/Panel';
import { Button } from '@/components/Button';
import { ReactElement, useState } from 'react';

const meta: Meta<typeof Select> = {
  component: Select,
  title: 'Forms/Select',
  tags: ['form-field', 'select', 'autodocs'],
};

export default meta;

export const CloudProvider: StoryObj<typeof Select> = {
  args: {
    label: 'Cloud provider',
  },
  render: props => (
    <Select {...props}>
      <Select.Item
        value="aws"
        icon="aws"
      >
        AWS
      </Select.Item>
      <Select.Item
        value="gcp"
        icon="gcp"
      >
        GCP
      </Select.Item>
      <Select.Item
        value="azure"
        icon="azure"
      >
        Azure
      </Select.Item>
    </Select>
  ),
};

export const OptionsAsChildren: StoryObj<typeof Select> = {
  args: {
    label: 'Label',
  },
  render: props => (
    <Select {...props}>
      <Select.Group heading="Group label">
        <Select.Item
          value="content0"
          icon="user"
        >
          Content0
        </Select.Item>
      </Select.Group>
      <div>
        <Select.Item value="content1">Content1 long text content</Select.Item>
      </div>
      <Select.Item
        value="content2"
        disabled
      >
        Content2
        <Select.ItemDescription>Description of a disabled item</Select.ItemDescription>
      </Select.Item>
      <Select.Item value="content3">
        Content3
        <Select.ItemDescription>Description of Content3</Select.ItemDescription>
      </Select.Item>
      <Select.Item
        value="content4"
        label="Content4"
      />
    </Select>
  ),
};

export const CustomTriggerProps: StoryObj<typeof Select> = {
  argTypes: {
    triggerProps: {
      control: 'object',
    },
  },
  args: {
    label: 'Custom Cloud provider',
    triggerProps: {
      className: 'custom-trigger',
      style: {
        border: '2px dashed #00f',
        borderRadius: '8px',
        maxWidth: '200px',
      },
      onFocus: () => console.log('🤖 Trigger focused!'),
      onMouseEnter: () => console.log('👀 Mouse entered trigger!'),
    },
  },
  render: props => (
    <Select {...props}>
      <Select.Item value="aws">AWS</Select.Item>
      <Select.Item value="gcp">GCP</Select.Item>
      <Select.Item value="azure">Azure</Select.Item>
    </Select>
  ),
  tags: ['form-field', 'select', 'autodocs'],
};

export const OptionsAsProp: StoryObj<typeof Select> = {
  args: {
    label: 'Label',
  },
  render: props => (
    <Select
      options={selectOptions}
      {...props}
    />
  ),
};

const remoteFruits = ['Blackberry', 'Blueberry', 'Cranberry', 'Raspberry', 'Strawberry'];

/**
 * `onSearchChange` reports the search text as the user types, so options can be loaded from a
 * backend. Here, typing "berry" adds matching fruits after a short delay. Options added during a
 * search show up as soon as they match.
 */
export const SearchWithRemoteOptions: StoryObj<typeof Select> = {
  args: {
    label: 'Fruit',
    showSearch: true,
  },
  render: props => {
    const [loaded, setLoaded] = useState<string[]>([]);
    const options = [...['Apple', 'Banana', 'Cherry'], ...loaded].map(fruit => ({
      value: fruit.toLowerCase(),
      label: fruit,
    }));

    return (
      <Select
        {...props}
        options={options}
        onSearchChange={search => {
          const term = search.trim().toLowerCase();
          setTimeout(() => {
            setLoaded(
              term.length < 2
                ? []
                : remoteFruits.filter(fruit => fruit.toLowerCase().includes(term))
            );
          }, 400);
        }}
      />
    );
  },
};

export const UseFullWidth = {
  args: {},
  render: () => {
    return (
      <Container fillWidth>
        <Panel width="200px">
          <Title type="h2">Full width items</Title>
          <Select useFullWidthItems>
            <Select.Item value="item 1">
              Ask and it will be given to you; seek and you will find; knock and the door
              will be opened to you.
            </Select.Item>
            <Select.Item value="item 2">
              For everyone who asks receives; the one who seeks finds; and to the one who
              knocks, the door will be opened.
            </Select.Item>
            <Select.Item value="item 3">
              Which of you, if your son asks for bread, will give him a stone?
            </Select.Item>
          </Select>

          <Title type="h2">Larger itemCharacterLimit</Title>
          <Select
            useFullWidthItems
            itemCharacterLimit="90ch"
          >
            <Select.Item value="item 1">
              Ask and it will be given to you; seek and you will find; knock and the door
              will be opened to you.
            </Select.Item>
            <Select.Item value="item 2">
              For everyone who asks receives; the one who seeks finds; and to the one who
              knocks, the door will be opened.
            </Select.Item>
            <Select.Item value="item 3">
              Which of you, if your son asks for bread, will give him a stone?
            </Select.Item>
          </Select>

          <Title type="h2">Not full width items</Title>
          <Select>
            <Select.Item value="item 1">
              Ask and it will be given to you; seek and you will find; knock and the door
              will be opened to you.
            </Select.Item>
            <Select.Item value="item 2">
              For everyone who asks receives; the one who seeks finds; and to the one who
              knocks, the door will be opened.
            </Select.Item>
            <Select.Item value="item 3">
              Which of you, if your son asks for bread, will give him a stone?
            </Select.Item>
          </Select>
        </Panel>
      </Container>
    );
  },
  tags: ['form-field', 'select', 'autodocs'],
};

export const MaxHeight = {
  args: {},
  render: () => {
    return (
      <Container fillWidth>
        <Panel>
          <Title type="h2">Select with max height</Title>
          <Select maxHeight="200px">
            <Select.Item value="item 1">Fish</Select.Item>
            <Select.Item value="item 2">Bread</Select.Item>
            <Select.Item value="item 3">Rocks</Select.Item>
            <Select.Item value="item 4">Snakes</Select.Item>
            <Select.Item value="item 5">Boats</Select.Item>
            <Select.Item value="item 6">Sandals</Select.Item>
            <Select.Item value="item 7">Potatoes</Select.Item>
            <Select.Item value="item 8">Rabbits</Select.Item>
          </Select>
        </Panel>
      </Container>
    );
  },
  tags: ['form-field', 'select', 'autodocs'],
};

export const NoOptions: StoryObj<typeof Select> = {
  // prettier-ignore
  args: { label: 'Label', customText: 'No results for "{search}"' },
  render: ({ customText, ...rest }) => (
    <Container
      fillWidth
      gap="sm"
    >
      <Panel width="400px">
        <Title type="h2">No options available</Title>
        <Text>
          When no options are available, the component will display a custom text.
        </Text>
        <Select
          options={[]}
          customText="No results match your filters. Try adjusting them."
          {...rest}
        />
      </Panel>
      <Panel width="400px">
        <Title type="h2">Search returns no results</Title>
        <Text>
          When the search returns no results, the component will display a custom text.
        </Text>
        <Select
          options={[
            { value: 'apple', label: 'Apple' },
            { value: 'banana', label: 'Banana' },
            { value: 'cherry', label: 'Cherry' },
          ]}
          customText={customText}
          {...rest}
        />
      </Panel>
    </Container>
  ),
};

interface NoOptionsComponentProps {
  onNewQueryClick: () => void;
}

const NoOptionsComponent = ({
  onNewQueryClick,
}: NoOptionsComponentProps): ReactElement => {
  return (
    <Container
      alignItems="start"
      color="default"
      fillWidth
      orientation="vertical"
      padding="lg"
      gap="md"
    >
      <Container
        alignItems="start"
        color="default"
        fillWidth
        orientation="vertical"
        gap="sm"
      >
        <Title
          type="h3"
          size="xl"
        >
          No options have been found
        </Title>
      </Container>
      <Button
        type="primary"
        iconLeft="plus"
        onClick={onNewQueryClick}
      >
        New option
      </Button>
    </Container>
  );
};

export const NoOptionCustomNode: StoryObj<typeof Select> = {
  // prettier-ignore
  args: { },
  render: () => (
    <Container
      fillWidth
      gap="sm"
    >
      <Panel width="400px">
        <Title type="h2">Search returns no results</Title>
        <Text>
          When the search returns no results, the component will display a custom text.
        </Text>
        <Select
          placeholder="Select an option"
          showSearch={false}
          noAvailableOptions={({ close }) => (
            <NoOptionsComponent
              onNewQueryClick={() => {
                close();
              }}
            />
          )}
        />
      </Panel>
    </Container>
  ),
};

/**
 * Stories below are dedicated visual-regression fixtures for the CSS Modules
 * migration. The harness decorator carries the `data-testid="select-harness"`
 * region the closed-state Playwright snapshots capture; open-state snapshots
 * click the trigger and screenshot the portalled popover dialog.
 */
const HarnessDecorator = (Story: () => ReactElement): ReactElement => (
  <div
    data-testid="select-harness"
    style={{ width: '320px', padding: '1rem' }}
  >
    <Story />
  </div>
);

const VRItems = (): ReactElement => (
  <>
    <Select.Group heading="Group label">
      <Select.Item
        value="content0"
        icon="user"
      >
        Content0
      </Select.Item>
    </Select.Group>
    <Select.Item value="content1">Content1 long text content</Select.Item>
    <Select.Item
      value="content2"
      disabled
    >
      Content2
      <Select.ItemDescription>Description of a disabled item</Select.ItemDescription>
    </Select.Item>
    <Select.Item value="content3">
      Content3
      <Select.ItemDescription>Description of Content3</Select.ItemDescription>
    </Select.Item>
    <Select.Item
      value="content4"
      label="Content4"
    />
  </>
);

export const VRDefault: StoryObj<typeof Select> = {
  decorators: [HarnessDecorator],
  args: { label: 'Label' },
  render: props => <Select {...props}>{VRItems()}</Select>,
};

export const VRSelected: StoryObj<typeof Select> = {
  decorators: [HarnessDecorator],
  args: { label: 'Label', value: 'content1' },
  render: props => <Select {...props}>{VRItems()}</Select>,
};

export const VRError: StoryObj<typeof Select> = {
  decorators: [HarnessDecorator],
  args: { label: 'Label', error: 'This field is required' },
  render: props => <Select {...props}>{VRItems()}</Select>,
};

export const VRDisabled: StoryObj<typeof Select> = {
  decorators: [HarnessDecorator],
  args: { label: 'Label', disabled: true, value: 'content1' },
  render: props => <Select {...props}>{VRItems()}</Select>,
};

export const VROpen: StoryObj<typeof Select> = {
  decorators: [HarnessDecorator],
  args: { label: 'Label', value: 'content1' },
  render: props => <Select {...props}>{VRItems()}</Select>,
};

export const VROpenWithSearch: StoryObj<typeof Select> = {
  decorators: [HarnessDecorator],
  args: { label: 'Label', showSearch: true },
  render: props => <Select {...props}>{VRItems()}</Select>,
};

export const VROpenNoData: StoryObj<typeof Select> = {
  decorators: [HarnessDecorator],
  args: {
    label: 'Label',
    options: [],
    customText: 'No results found',
  },
};
