import { renderCUI } from '@/utils/test-utils';
import { Collapsible } from '@/components/Collapsible';
import { fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('Collapsible', () => {
  const onOpenChange = vi.fn();
  beforeEach(() => {
    onOpenChange.mockReset();
  });
  const renderCollapsible = () =>
    renderCUI(
      <Collapsible onOpenChange={onOpenChange}>
        <Collapsible.Header data-testid="collapsible-header">
          <Collapsible.Trigger data-testid="collapsible-trigger" />
          <div>Collapsible Header Text</div>
        </Collapsible.Header>
        <Collapsible.Content data-testid="collapsible-content">
          <div>This is a sample data to experiment the collapsible</div>
        </Collapsible.Content>
      </Collapsible>
    );

  it('should open collapsible on click trigger', () => {
    const { queryByTestId } = renderCollapsible();
    const collapsibleTrigger = queryByTestId('collapsible-trigger');
    expect(collapsibleTrigger).not.toBeNull();
    expect(queryByTestId('collapsible-content')).toBeNull();
    collapsibleTrigger && fireEvent.click(collapsibleTrigger);
    expect(onOpenChange).toHaveBeenCalledTimes(1);

    expect(queryByTestId('collapsible-content')).not.toBeNull();
    collapsibleTrigger && fireEvent.click(collapsibleTrigger);
    expect(onOpenChange).toHaveBeenCalledTimes(2);
    expect(queryByTestId('collapsible-content')).toBeNull();
  });

  it('should not open collapsible on click header and not trigger', () => {
    const { queryByTestId } = renderCollapsible();
    const collapsibleHeader = queryByTestId('collapsible-header');
    expect(collapsibleHeader).not.toBeNull();
    expect(queryByTestId('collapsible-content')).toBeNull();
    collapsibleHeader && fireEvent.click(collapsibleHeader);
    expect(onOpenChange).toHaveBeenCalledTimes(0);
    expect(queryByTestId('collapsible-content')).toBeNull();
  });

  describe('accessibility', () => {
    const renderWithHeader = () =>
      renderCUI(
        <Collapsible>
          <Collapsible.Header wrapInTrigger>Advanced settings</Collapsible.Header>
          <Collapsible.Content>Panel body</Collapsible.Content>
        </Collapsible>
      );

    it('names a trigger from its own content, not a placeholder', () => {
      const { getByRole, queryByRole } = renderCUI(
        <Collapsible>
          <Collapsible.Trigger>Advanced settings</Collapsible.Trigger>
          <Collapsible.Content>Panel body</Collapsible.Content>
        </Collapsible>
      );

      const trigger = getByRole('button', { name: 'Advanced settings' });
      expect(trigger).not.toHaveAttribute('aria-label');
      expect(queryByRole('button', { name: 'trigger children' })).toBeNull();
    });

    it('names the header chevron trigger from the header label', () => {
      const { getByRole } = renderWithHeader();

      expect(getByRole('button', { name: 'Advanced settings' })).toBeInTheDocument();
    });

    it('falls back to "Toggle" for a trigger with no content or label', () => {
      const { getByRole } = renderCUI(
        <Collapsible>
          <Collapsible.Trigger />
        </Collapsible>
      );

      expect(getByRole('button', { name: 'Toggle' })).toBeInTheDocument();
    });

    it('honors a consumer aria-label on the trigger', () => {
      const { getByRole } = renderCUI(
        <Collapsible>
          <Collapsible.Trigger aria-label="Show filters" />
        </Collapsible>
      );

      expect(getByRole('button', { name: 'Show filters' })).toBeInTheDocument();
    });

    it('reflects the state in aria-expanded and points aria-controls at the content', async () => {
      const { getByRole, getByText } = renderWithHeader();
      const trigger = getByRole('button', { name: 'Advanced settings' });

      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(trigger).not.toHaveAttribute('aria-controls');

      await userEvent.click(trigger);

      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      expect(trigger).toHaveAttribute('aria-controls', getByText('Panel body').id);
      expect(getByText('Panel body').id).not.toBe('');
    });

    it('uses a consumer id on the content for aria-controls', () => {
      const { getByRole } = renderCUI(
        <Collapsible open>
          <Collapsible.Trigger>Advanced settings</Collapsible.Trigger>
          <Collapsible.Content id="advanced-panel">Panel body</Collapsible.Content>
        </Collapsible>
      );

      expect(getByRole('button', { name: 'Advanced settings' })).toHaveAttribute(
        'aria-controls',
        'advanced-panel'
      );
    });

    it('toggles from the keyboard', async () => {
      const { getByRole, queryByText } = renderWithHeader();

      await userEvent.tab();
      expect(getByRole('button', { name: 'Advanced settings' })).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      expect(queryByText('Panel body')).toBeInTheDocument();
      await userEvent.keyboard(' ');
      expect(queryByText('Panel body')).not.toBeInTheDocument();
    });

    it('keeps the chevron decorative', () => {
      const { queryByRole } = renderWithHeader();

      expect(queryByRole('img')).not.toBeInTheDocument();
    });
  });
});
