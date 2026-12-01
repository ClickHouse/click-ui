import { Checkbox } from '@/components/Checkbox';
import { HoverCard } from '@/components/HoverCard';
import type { HoverCardProps } from '@/components/HoverCard';
import { fireEvent, waitFor } from '@testing-library/react';
import { renderCUI } from '@/utils/test-utils';
// import userEvent from "@testing-library/user-event";

describe('HoverCard', () => {
  // The card stays open while the pointer is between the trigger and the card.
  // jsdom lays everything out at 0,0 and has no PointerEvent, so the leave is
  // a mouse event that says where the pointer went.
  const pointerLeave = (element: Element) =>
    fireEvent(element, new MouseEvent('pointerleave', { clientX: 500, clientY: 500 }));

  const renderHoverCard = (props: HoverCardProps) =>
    renderCUI(
      <HoverCard
        openDelay={0}
        closeDelay={0}
        {...props}
      >
        <HoverCard.Trigger>Hover Here</HoverCard.Trigger>
        <HoverCard.Content data-testid="popover-panel">
          <div>
            Click on the input element below
            <Checkbox />
            <div>This is a sample data to experiment the hoverCard</div>
          </div>
        </HoverCard.Content>
      </HoverCard>
    );

  it('should open hover card on hover', async () => {
    const { getByText } = renderHoverCard({});
    const hoverCardTrigger = getByText('Hover Here');
    expect(hoverCardTrigger).not.toBeNull();
    fireEvent.pointerEnter(hoverCardTrigger);
    await waitFor(() => {
      expect(getByText('Click on the input element below')).not.toBeNull();
    });
  });

  it('should not close hoverCard on clicking the checkbox', async () => {
    const { getByTestId, getByText } = renderHoverCard({});
    const hoverCardTrigger = getByText('Hover Here');
    expect(hoverCardTrigger).not.toBeNull();
    fireEvent.pointerEnter(hoverCardTrigger);

    await waitFor(() => {
      expect(getByText('Click on the input element below')).not.toBeNull();
    });
    const checkbox = getByTestId('checkbox');
    fireEvent.click(checkbox);
    expect(getByText('Click on the input element below')).not.toBeNull();
  });

  it('should close hover card on pointerLeave', async () => {
    const { getByText, queryByText } = renderHoverCard({});
    const hoverCardTrigger = getByText('Hover Here');
    expect(hoverCardTrigger).not.toBeNull();
    fireEvent.pointerEnter(hoverCardTrigger);

    await waitFor(() => {
      expect(getByText('Click on the input element below')).not.toBeNull();
    });
    pointerLeave(hoverCardTrigger);
    await waitFor(() => {
      expect(queryByText('Click on the input element below')).not.toBeInTheDocument();
    });
  });

  it('should not close hover card on pointerLeave and focus ', async () => {
    const { getByText, queryByText, getByTestId } = renderHoverCard({});
    const hoverCardTrigger = getByText('Hover Here');
    expect(hoverCardTrigger).not.toBeNull();
    fireEvent.pointerEnter(hoverCardTrigger);

    await waitFor(() => {
      expect(getByText('Click on the input element below')).not.toBeNull();
    });
    const checkbox = getByTestId('checkbox');
    fireEvent.click(checkbox);
    pointerLeave(getByTestId('popover-panel'));
    await waitFor(() => {
      expect(queryByText('Click on the input element below')).not.toBeInTheDocument();
    });
  });
});
