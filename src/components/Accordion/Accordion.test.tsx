import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion } from '@/components/Accordion';
import { renderCUI } from '@/utils/test-utils';

interface RenderAccordionProps {
  title: string;
  content?: string;
}

const accordionCss = readFileSync(join(__dirname, 'Accordion.module.css'), 'utf8');

describe('Accordion', () => {
  const renderAccordion = ({ title, content }: RenderAccordionProps) =>
    renderCUI(
      <Accordion title={title}>
        <div>{content}</div>
      </Accordion>
    );
  it('given no arguments, should render the accordion', () => {
    const title = 'Test accordion';
    const rendered = renderAccordion({ title });

    const accordion = rendered.getByText(title);
    expect(accordion).toBeTruthy;
  });

  it("given a title, should render the accordion's title", () => {
    const title = 'Test title';
    const rendered = renderAccordion({ title });

    const accordion = rendered.getByText(title);
    expect(accordion.textContent).toEqual(title);
  });

  it('given some content, should render the content when clicked', () => {
    const content = 'Accordion content';
    const title = 'Test title';
    const rendered = renderAccordion({ title, content });

    const accordion = rendered.getByText(title);
    fireEvent.click(accordion);
    const accordionContent = rendered.getByText(content);
    expect(accordionContent.textContent).toEqual(content);
  });

  it('exposes its state on the trigger button', async () => {
    const onValueChange = vi.fn();
    const { getByRole, queryByRole } = renderCUI(
      <Accordion
        title="Test title"
        onValueChange={onValueChange}
      >
        Accordion content
      </Accordion>
    );
    const trigger = getByRole('button', { name: /Test title/ });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(queryByRole('region')).toBeNull();

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    // UI SDK links the trigger to its panel once the panel has mounted.
    await waitFor(() => {
      expect(trigger).toHaveAttribute('aria-controls', getByRole('region').id);
    });
    expect(onValueChange.mock.calls[0][0]).toBe('item');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(onValueChange.mock.calls[1][0]).toBe('');
  });

  it('opens from defaultValue', () => {
    const { getByRole } = renderCUI(
      <Accordion
        title="Test title"
        defaultValue="item"
      >
        Accordion content
      </Accordion>
    );
    expect(getByRole('button', { name: /Test title/ })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });

  it('hides the chevron from assistive technology', () => {
    const { getByRole, queryByLabelText } = renderAccordion({ title: 'Details' });
    const trigger = getByRole('button', { name: 'Details' });
    expect(trigger.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(queryByLabelText('accordion icon')).not.toBeInTheDocument();
  });

  describe('keyboard', () => {
    it('opens and closes with Enter and Space', async () => {
      const user = userEvent.setup();
      const { getByRole, queryByText } = renderAccordion({
        title: 'Details',
        content: 'Panel text',
      });
      await user.tab();
      const trigger = getByRole('button', { name: 'Details' });
      expect(trigger).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      await user.keyboard(' ');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(queryByText('Panel text')).not.toBeInTheDocument();
    });

    it('keeps focus on the header for the arrow keys, Home and End', async () => {
      const user = userEvent.setup();
      const { getByRole } = renderAccordion({ title: 'Details' });
      await user.tab();
      await user.keyboard('{ArrowDown}{ArrowUp}{Home}{End}');
      expect(getByRole('button', { name: 'Details' })).toHaveFocus();
    });

    it('leaves the arrow keys alone inside the open panel', async () => {
      const user = userEvent.setup();
      const onKeyDown = vi.fn((event: KeyboardEvent) => event.defaultPrevented);
      const { getByRole } = renderCUI(
        <Accordion
          title="Details"
          defaultValue="item"
        >
          <input
            aria-label="Name"
            onKeyDown={event => onKeyDown(event.nativeEvent)}
          />
        </Accordion>
      );
      const input = getByRole('textbox', { name: 'Name' });
      await user.click(input);
      await user.keyboard('{ArrowDown}{Home}');
      expect(input).toHaveFocus();
      const root = input.closest('[data-orientation]');
      const prevented = vi.fn();
      root?.addEventListener('keydown', event => prevented(event.defaultPrevented));
      await user.keyboard('{ArrowDown}');
      expect(prevented).toHaveBeenCalledWith(false);
    });
  });

  describe('disabled', () => {
    it('is marked disabled and does not open on click, Enter or Space', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const { getByRole, queryByText } = renderCUI(
        <Accordion
          title="Details"
          disabled
          onValueChange={onValueChange}
        >
          Panel text
        </Accordion>
      );
      const trigger = getByRole('button', { name: 'Details' });
      expect(trigger).toHaveAttribute('aria-disabled', 'true');
      expect(trigger).toHaveAttribute('data-disabled');
      expect(accordionCss).toMatch(
        /\.accordion__trigger\[data-disabled\][^{]*\{[^}]*cursor: not-allowed;/
      );

      await user.click(trigger);
      act(() => trigger.focus());
      await user.keyboard('{Enter}');
      await user.keyboard(' ');

      expect(onValueChange).not.toHaveBeenCalled();
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(queryByText('Panel text')).not.toBeInTheDocument();
    });
  });
});
