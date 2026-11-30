import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tabs, FullWidthTabs } from '@/components/Tabs';
import { TabsProps } from '@/components/Tabs';
import { renderCUI } from '@/utils/test-utils';

const tabsCss = readFileSync(join(__dirname, 'Tabs.module.css'), 'utf8');

describe('Tabs', () => {
  const renderTabs = (props: TabsProps) => renderCUI(<Tabs {...props} />);

  it('should render the Tabs', () => {
    const { getByText } = renderTabs({
      children: <p>Common text</p>,
      defaultValue: '1',
    });
    expect(getByText('Common text').textContent).toBe('Common text');
  });

  it('should switch between tabs', () => {
    const { getByText } = renderTabs({
      defaultValue: 'tab1',
      ariaLabel: 'Tabs',
      children: (
        <>
          <Tabs.TriggersList>
            <Tabs.Trigger
              value="tab1"
              key="tab1"
            >
              tab1
            </Tabs.Trigger>
            <Tabs.Trigger
              value="tab2"
              key="tab2"
            >
              tab2
            </Tabs.Trigger>
            <Tabs.Trigger
              value="tab3"
              key="tab3"
            >
              tab3
            </Tabs.Trigger>
          </Tabs.TriggersList>
          <Tabs.Content value="tab1">Tab 1 content</Tabs.Content>
          <Tabs.Content value="tab2">Tab 2 content</Tabs.Content>
          <Tabs.Content value="tab3">Tab 3 content</Tabs.Content>
        </>
      ),
    });
    [1, 2, 3].forEach(async n => {
      const tab = getByText(`tab${n}`);
      userEvent.click(tab);
      await waitFor(() => {
        const content = getByText(`Tab ${n} content`);
        expect(content.textContent).toEqual(`Tab ${n} content`);
      });
    });
  });

  it('should execute callback on value change', async () => {
    let counter = 0;
    const { getByText } = renderTabs({
      onValueChange: () => counter++,
      children: (
        <>
          <Tabs.TriggersList>
            <Tabs.Trigger
              value="tab1"
              key="tab1"
            >
              tab1
            </Tabs.Trigger>
            <Tabs.Trigger
              value="tab2"
              key="tab2"
            >
              tab2
            </Tabs.Trigger>
            <Tabs.Trigger
              value="tab3"
              key="tab3"
            >
              tab3
            </Tabs.Trigger>
          </Tabs.TriggersList>
          <Tabs.Content value="tab1">Tab 1 content</Tabs.Content>
          <Tabs.Content value="tab2">Tab 2 content</Tabs.Content>
          <Tabs.Content value="tab3">Tab 3 content</Tabs.Content>
        </>
      ),
      defaultValue: 'tab1',
    });
    const tab = getByText('tab2');
    userEvent.click(tab);
    await waitFor(() => {
      expect(counter).toEqual(1);
    });
  });

  describe('semantics and keyboard', () => {
    const tabs = (
      <>
        <Tabs.TriggersList>
          <Tabs.Trigger value="tab1">tab1</Tabs.Trigger>
          <Tabs.Trigger value="tab2">tab2</Tabs.Trigger>
        </Tabs.TriggersList>
        <Tabs.Content value="tab1">Tab 1 content</Tabs.Content>
        <Tabs.Content value="tab2">Tab 2 content</Tabs.Content>
      </>
    );

    it('selects no tab without a defaultValue', () => {
      const { getAllByRole, queryByRole } = renderTabs({ children: tabs });
      getAllByRole('tab').forEach(tab => {
        expect(tab).toHaveAttribute('aria-selected', 'false');
      });
      expect(queryByRole('tabpanel')).toBeNull();
    });

    it('links the selected tab to its panel', () => {
      const { getByRole } = renderTabs({ children: tabs, defaultValue: 'tab1' });
      expect(getByRole('tablist')).toBeInTheDocument();
      const tab = getByRole('tab', { name: 'tab1' });
      const panel = getByRole('tabpanel');
      expect(tab).toHaveAttribute('aria-selected', 'true');
      expect(tab).toHaveAttribute('aria-controls', panel.id);
      expect(panel).toHaveAttribute('aria-labelledby', tab.id);
      expect(panel).toHaveTextContent('Tab 1 content');
    });

    it('has one tab stop and selects with the arrow keys', async () => {
      const onValueChange = vi.fn();
      const { getByRole } = renderTabs({
        children: tabs,
        defaultValue: 'tab1',
        onValueChange,
      });
      await userEvent.tab();
      expect(getByRole('tab', { name: 'tab1' })).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}');
      expect(getByRole('tab', { name: 'tab2' })).toHaveFocus();
      expect(getByRole('tab', { name: 'tab2' })).toHaveAttribute('aria-selected', 'true');
      expect(getByRole('tabpanel')).toHaveTextContent('Tab 2 content');
      expect(onValueChange).toHaveBeenCalledTimes(1);
      expect(onValueChange.mock.calls[0][0]).toBe('tab2');
      await userEvent.tab();
      expect(getByRole('tabpanel')).toHaveFocus();
    });

    it('follows a controlled value', () => {
      const { getByRole } = renderTabs({ children: tabs, value: 'tab2' });
      expect(getByRole('tab', { name: 'tab2' })).toHaveAttribute('aria-selected', 'true');
      expect(getByRole('tabpanel')).toHaveTextContent('Tab 2 content');
    });
  });
});

describe('FullWidthTabs', () => {
  it('should render the FullWidthTabs', () => {
    const { getByText } = renderCUI(
      <FullWidthTabs>
        <FullWidthTabs.TriggersList>
          <FullWidthTabs.Trigger
            value="tab1"
            key="tab1"
          >
            Tab 1
          </FullWidthTabs.Trigger>
          <FullWidthTabs.Trigger
            value="tab2"
            key="tab2"
          >
            Tab 2
          </FullWidthTabs.Trigger>
          <FullWidthTabs.Trigger
            value="tab3"
            key="tab3"
          >
            Tab 3
          </FullWidthTabs.Trigger>
        </FullWidthTabs.TriggersList>
        <FullWidthTabs.Content value="tab1">Tab 1 content</FullWidthTabs.Content>
        <FullWidthTabs.Content value="tab2">Tab 2 content</FullWidthTabs.Content>
        <FullWidthTabs.Content value="tab3">Tab 3 content</FullWidthTabs.Content>
      </FullWidthTabs>
    );
    expect(getByText('Tab 1').textContent).toBe('Tab 1');
  });

  describe('disabled tab', () => {
    const renderTabs = (props: TabsProps) => renderCUI(<Tabs {...props} />);
    const renderWithDisabled = (onValueChange = vi.fn()) =>
      renderTabs({
        defaultValue: 'tab1',
        onValueChange,
        children: (
          <>
            <Tabs.TriggersList>
              <Tabs.Trigger value="tab1">tab1</Tabs.Trigger>
              <Tabs.Trigger
                value="tab2"
                disabled
              >
                tab2
              </Tabs.Trigger>
              <Tabs.Trigger value="tab3">tab3</Tabs.Trigger>
            </Tabs.TriggersList>
            <Tabs.Content value="tab1">panel1</Tabs.Content>
            <Tabs.Content value="tab2">panel2</Tabs.Content>
            <Tabs.Content value="tab3">panel3</Tabs.Content>
          </>
        ),
      });

    it('is marked disabled for assistive technology and for styling', () => {
      const { getByRole } = renderWithDisabled();
      const tab = getByRole('tab', { name: 'tab2' });
      expect(tab).toHaveAttribute('aria-disabled', 'true');
      expect(tab).toHaveAttribute('data-disabled');
      expect(tabsCss).toMatch(
        /\.tabs__trigger\[data-disabled\][^{]*\{[^}]*cursor: not-allowed;/
      );
    });

    it('is not selected by a click, Enter or Space', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const { getByRole, queryByText } = renderWithDisabled(onValueChange);
      const tab = getByRole('tab', { name: 'tab2' });

      await user.click(tab);
      act(() => tab.focus());
      await user.keyboard('{Enter}');
      await user.keyboard(' ');

      expect(onValueChange).not.toHaveBeenCalled();
      expect(tab).toHaveAttribute('aria-selected', 'false');
      expect(queryByText('panel2')).not.toBeInTheDocument();
      expect(getByRole('tab', { name: 'tab1' })).toHaveAttribute('aria-selected', 'true');
    });
  });

  it('renders its child as the root with asChild', () => {
    const { getByTestId, getByRole } = renderCUI(
      <Tabs
        asChild
        defaultValue="tab1"
        data-testid="tabs-root"
      >
        <section>
          <Tabs.TriggersList>
            <Tabs.Trigger value="tab1">tab1</Tabs.Trigger>
          </Tabs.TriggersList>
          <Tabs.Content value="tab1">panel1</Tabs.Content>
        </section>
      </Tabs>
    );
    expect(getByTestId('tabs-root').tagName).toBe('SECTION');
    expect(getByRole('tab', { name: 'tab1' })).toHaveAttribute('aria-selected', 'true');
  });
});
