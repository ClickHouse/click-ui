import { createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { act } from '@testing-library/react';
import { PortalProvider } from '@/providers/PortalProvider';
import { TooltipProps } from '@/components/Tooltip';
import { Tooltip } from './Tooltip';
import { waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderCUI } from '@/utils/test-utils';

describe('Tooltip', () => {
  const renderTooltip = (props: TooltipProps) =>
    renderCUI(
      <Tooltip {...props}>
        <Tooltip.Trigger>Hover Here</Tooltip.Trigger>
        <Tooltip.Content data-testid="tooltip-content">Tooltip content</Tooltip.Content>
      </Tooltip>
    );

  // The content is in `document.body` once mounted, hidden while the tooltip is closed.
  it('should open tooltip on hover', async () => {
    const { getAllByText, getByText } = renderTooltip({});
    const TooltipTrigger = getAllByText('Hover Here');
    expect(TooltipTrigger.length).toEqual(1);
    expect(getByText('Tooltip content')).not.toBeVisible();
    await userEvent.hover(TooltipTrigger[0]);
    await waitFor(() => expect(getByText('Tooltip content')).toBeVisible());
  });

  it('should show the tooltip if the open prop is true', async () => {
    const { getByText } = renderTooltip({ open: true });
    expect(getByText('Tooltip content')).toBeVisible();
  });

  it('should not open tooltip on hover if it is disabled', async () => {
    const { queryAllByText, getByText, queryByRole } = renderTooltip({ disabled: true });
    const TooltipTrigger = queryAllByText('Hover Here');
    expect(TooltipTrigger.length).toEqual(1);
    await userEvent.hover(TooltipTrigger[0]);
    await new Promise(resolve => setTimeout(resolve, 700));
    expect(getByText('Tooltip content')).not.toBeVisible();
    expect(queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('should close hover card on pointerLeave', async () => {
    const user = userEvent.setup();
    const { getByText, getByTestId } = renderTooltip({});
    const TooltipTrigger = getByText('Hover Here');
    expect(TooltipTrigger).not.toBeNull();
    await user.hover(TooltipTrigger);
    await waitFor(() => expect(getByTestId('tooltip-content')).toBeVisible());
    // jsdom lays everything out at 0,0, where the pointer still counts as
    // being between the trigger and the tooltip. Move it clearly away.
    await user.pointer({
      target: document.body,
      coords: { clientX: 500, clientY: 500 },
    });
    await waitFor(() => expect(getByTestId('tooltip-content')).not.toBeVisible());
  });

  describe('Trigger', () => {
    it('passes its props to the child with asChild', () => {
      const { getByRole } = renderCUI(
        <Tooltip>
          <Tooltip.Trigger
            asChild
            aria-label="Copy query"
          >
            <button type="button">Copy</button>
          </Tooltip.Trigger>
          <Tooltip.Content>Tooltip content</Tooltip.Content>
        </Tooltip>
      );
      expect(getByRole('button', { name: 'Copy query' })).toBeInTheDocument();
    });

    it("calls its onClick together with the child's onClick with asChild", async () => {
      const onTriggerClick = vi.fn();
      const onChildClick = vi.fn();
      const { getByRole } = renderCUI(
        <Tooltip>
          <Tooltip.Trigger
            asChild
            onClick={onTriggerClick}
          >
            <button
              type="button"
              onClick={onChildClick}
            >
              Copy
            </button>
          </Tooltip.Trigger>
          <Tooltip.Content>Tooltip content</Tooltip.Content>
        </Tooltip>
      );
      await userEvent.click(getByRole('button', { name: 'Copy' }));
      expect(onChildClick).toHaveBeenCalledTimes(1);
      expect(onTriggerClick).toHaveBeenCalledTimes(1);
    });

    it('points its ref at the child with asChild', () => {
      const ref = createRef<HTMLButtonElement>();
      const { getByRole } = renderCUI(
        <Tooltip>
          <Tooltip.Trigger
            asChild
            ref={ref}
          >
            <button type="button">Copy</button>
          </Tooltip.Trigger>
          <Tooltip.Content>Tooltip content</Tooltip.Content>
        </Tooltip>
      );
      expect(ref.current).toBe(getByRole('button', { name: 'Copy' }));
    });

    it('passes its props to the wrapper element without asChild', () => {
      const { getByText } = renderCUI(
        <Tooltip>
          <Tooltip.Trigger id="trigger-id">Hover Here</Tooltip.Trigger>
          <Tooltip.Content>Tooltip content</Tooltip.Content>
        </Tooltip>
      );
      expect(getByText('Hover Here')).toHaveAttribute('id', 'trigger-id');
    });

    it('points its ref at the wrapper element without asChild', () => {
      const ref = createRef<HTMLDivElement>();
      const { getByText } = renderCUI(
        <Tooltip>
          <Tooltip.Trigger ref={ref}>Hover Here</Tooltip.Trigger>
          <Tooltip.Content>Tooltip content</Tooltip.Content>
        </Tooltip>
      );
      expect(ref.current).toBe(getByText('Hover Here'));
    });
  });

  describe('Content placement', () => {
    it('renders the content in document.body, not next to the trigger', () => {
      const { getByText, getByTestId } = renderCUI(
        <p data-testid="paragraph">
          <Tooltip>
            <Tooltip.Trigger asChild>
              <span>Hover Here</span>
            </Tooltip.Trigger>
            <Tooltip.Content>Tooltip content</Tooltip.Content>
          </Tooltip>
        </p>
      );
      const content = getByText('Tooltip content');
      expect(content.parentElement).toBe(document.body);
      expect(getByTestId('paragraph')).not.toContainElement(content);
      expect(getByText('Hover Here').nextElementSibling).toBeNull();
    });

    it('logs no invalid nesting error inside a paragraph', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {});
      renderCUI(
        <p>
          <Tooltip>
            <Tooltip.Trigger asChild>
              <span>Hover Here</span>
            </Tooltip.Trigger>
            <Tooltip.Content>Tooltip content</Tooltip.Content>
          </Tooltip>
        </p>
      );
      expect(error).not.toHaveBeenCalled();
      error.mockRestore();
    });

    it('renders the content in the container prop', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);
      const { getByText } = renderCUI(
        <Tooltip>
          <Tooltip.Trigger>Hover Here</Tooltip.Trigger>
          <Tooltip.Content container={container}>Tooltip content</Tooltip.Content>
        </Tooltip>
      );
      expect(getByText('Tooltip content').parentElement).toBe(container);
      container.remove();
    });

    it('renders the content in the PortalProvider container', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);
      const { getByText } = renderCUI(
        <PortalProvider container={container}>
          <Tooltip>
            <Tooltip.Trigger>Hover Here</Tooltip.Trigger>
            <Tooltip.Content>Tooltip content</Tooltip.Content>
          </Tooltip>
        </PortalProvider>
      );
      expect(getByText('Tooltip content').parentElement).toBe(container);
      container.remove();
    });

    const serverTree = (
      <p>
        <Tooltip>
          <Tooltip.Trigger asChild>
            <span>Hover Here</span>
          </Tooltip.Trigger>
          <Tooltip.Content>Tooltip content</Tooltip.Content>
        </Tooltip>
      </p>
    );

    it('renders no tooltip element on the server', () => {
      const html = renderToString(serverTree);
      expect(html).toContain('Hover Here');
      expect(html).not.toContain('role="tooltip"');
      expect(html).not.toContain('Tooltip content');
    });

    it('hydrates without a mismatch, then adds the content to document.body', async () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {});
      const onRecoverableError = vi.fn();
      const host = document.createElement('div');
      host.innerHTML = renderToString(serverTree);
      document.body.appendChild(host);
      const root = await act(async () =>
        hydrateRoot(host, serverTree, { onRecoverableError })
      );
      expect(onRecoverableError).not.toHaveBeenCalled();
      expect(error).not.toHaveBeenCalled();
      const content = document.querySelector('[role="tooltip"]');
      expect(content).toHaveTextContent('Tooltip content');
      expect(content?.parentElement).toBe(document.body);
      await act(async () => root.unmount());
      host.remove();
      error.mockRestore();
    });
  });

  describe('Accessible name', () => {
    it('names an icon-only trigger', async () => {
      const { findByRole } = renderCUI(
        <Tooltip>
          <Tooltip.Trigger asChild>
            {/* eslint-disable-next-line jsx-a11y/control-has-associated-label -- the tooltip under test names it */}
            <button type="button">
              <svg aria-hidden="true" />
            </button>
          </Tooltip.Trigger>
          <Tooltip.Content>Copy query</Tooltip.Content>
        </Tooltip>
      );
      expect(await findByRole('button', { name: 'Copy query' })).toBeInTheDocument();
    });

    it('describes a trigger that has its own name', async () => {
      const { getByRole } = renderCUI(
        <Tooltip>
          <Tooltip.Trigger asChild>
            <button type="button">Copy</button>
          </Tooltip.Trigger>
          <Tooltip.Content>Copies the query</Tooltip.Content>
        </Tooltip>
      );
      const button = getByRole('button', { name: 'Copy' });
      await waitFor(() => expect(button).toHaveAccessibleDescription('Copies the query'));
    });
  });

  describe('Arrow', () => {
    it('renders an arrow inside the content with showArrow', () => {
      const { getByTestId } = renderCUI(
        <Tooltip open>
          <Tooltip.Trigger>Hover Here</Tooltip.Trigger>
          <Tooltip.Content
            showArrow
            data-testid="tooltip-content"
          >
            Tooltip content
          </Tooltip.Content>
        </Tooltip>
      );
      const content = getByTestId('tooltip-content');
      const arrow = content.querySelector(':scope > [aria-hidden="true"]');
      expect(arrow).not.toBeNull();
      expect(arrow?.className).toMatch(/content__arrow/);
      expect(content).toHaveAttribute('data-side');
    });

    it('renders no arrow by default', () => {
      const { getByTestId } = renderTooltip({ open: true });
      expect(
        getByTestId('tooltip-content').querySelector('[aria-hidden="true"]')
      ).toBeNull();
    });
  });

  describe('Props kept from the Radix-based Tooltip', () => {
    it('accepts the removed content props and keeps them off the DOM', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {});
      const { getByTestId } = renderCUI(
        <Tooltip open>
          <Tooltip.Trigger>Hover Here</Tooltip.Trigger>
          <Tooltip.Content
            data-testid="tooltip-content"
            avoidCollisions={false}
            collisionBoundary={null}
            collisionPadding={{ top: 4, left: 8 }}
            sticky="always"
            hideWhenDetached
            forceMount
            onEscapeKeyDown={() => {}}
            onPointerDownOutside={() => {}}
          >
            Tooltip content
          </Tooltip.Content>
        </Tooltip>
      );
      const content = getByTestId('tooltip-content');
      for (const name of [
        'avoidcollisions',
        'collisionboundary',
        'collisionpadding',
        'sticky',
        'hidewhendetached',
        'forcemount',
      ]) {
        expect(content).not.toHaveAttribute(name);
      }
      expect(error).not.toHaveBeenCalled();
      error.mockRestore();
    });

    it('calls onEscapeKeyDown, which can keep the tooltip open', async () => {
      const user = userEvent.setup();
      const onEscapeKeyDown = vi.fn((event: KeyboardEvent) => event.preventDefault());
      const { getByRole, getByText } = renderCUI(
        <Tooltip>
          <Tooltip.Trigger asChild>
            <button type="button">Copy</button>
          </Tooltip.Trigger>
          <Tooltip.Content onEscapeKeyDown={onEscapeKeyDown}>
            Tooltip content
          </Tooltip.Content>
        </Tooltip>
      );
      await user.tab();
      expect(getByRole('button', { name: 'Copy' })).toHaveFocus();
      await waitFor(() => expect(getByText('Tooltip content')).toBeVisible());
      await user.keyboard('{Escape}');
      expect(onEscapeKeyDown).toHaveBeenCalledTimes(1);
      expect(getByText('Tooltip content')).toBeVisible();
    });
  });
});
