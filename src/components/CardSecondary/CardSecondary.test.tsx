import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CardSecondary, CardSecondaryProps } from '@/components/CardSecondary';
import { Icon } from '@/components/Icon';
import { renderCUI } from '@/utils/test-utils';

describe('CardSecondary Component', () => {
  const renderCard = (props: CardSecondaryProps) =>
    renderCUI(<CardSecondary {...props} />);

  it('should render the title', () => {
    const title = 'Test card component';
    renderCard({
      title,
      icon: 'warning',
      description: '',
      infoUrl: '',
      infoText: '',
    });

    expect(screen.getAllByText(title).length).toEqual(1);
  });

  it('should render the description when provided', () => {
    const description = 'This is the card description';
    renderCard({
      icon: 'warning',
      title: '',
      description,
      infoUrl: '',
      infoText: '',
    });

    expect(screen.getAllByText(description).length).toEqual(1);
  });

  it('should render the badge when hasBadge prop is present', () => {
    const badgeText = 'I should eat more bananas';
    renderCard({
      icon: 'warning',
      title: '',
      description: '',
      infoUrl: '',
      infoText: '',
      badgeText,
    });

    expect(screen.getAllByText(badgeText).length).toEqual(1);
  });

  it('should render an image when iconUrl is provided', () => {
    const iconUrl = 'https://example.com/icon.png';
    renderCard({
      iconUrl,
      title: 'Card with custom icon',
      description: '',
      infoUrl: '',
      infoText: '',
    });

    const imgElement = screen.getByAltText('card icon');
    expect(imgElement).toHaveAttribute('src', iconUrl);
  });

  it('should render the info text', () => {
    const infoText = 'hi there';
    renderCard({
      title: 'Test card component',
      icon: 'warning',
      description: '',
      infoUrl: '',
      infoText,
    });

    expect(screen.getAllByText(infoText).length).toEqual(1);
  });

  it('should render custom the info icon', () => {
    renderCard({
      title: 'Test card component',
      icon: 'warning',
      description: '',
      infoUrl: '',
      infoText: 'Read more',
      infoIcon: 'popout',
    });

    // The info icon is decorative (the link text names the link), so it is
    // identified by its glyph instead of a token-name label.
    const { container } = renderCUI(<Icon name="popout" />);
    const infoIcon = screen.getByText('Read more').parentElement?.querySelector('svg');
    expect(infoIcon).toHaveAttribute('aria-hidden', 'true');
    expect(infoIcon?.innerHTML).toEqual(container.querySelector('svg')?.innerHTML);
  });

  it('should render chevron-right by default', () => {
    renderCard({
      title: 'Test card component',
      icon: 'warning',
      description: '',
      infoUrl: '',
      infoText: 'Read more',
    });

    const { container } = renderCUI(<Icon name="chevron-right" />);
    const infoIcon = screen.getByText('Read more').parentElement?.querySelector('svg');
    expect(infoIcon).toHaveAttribute('aria-hidden', 'true');
    expect(infoIcon?.innerHTML).toEqual(container.querySelector('svg')?.innerHTML);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  describe('tab order', () => {
    it('is not a Tab stop on its own: Tab goes straight to the link inside', async () => {
      renderCard({
        title: 'Test card component',
        icon: 'warning',
        description: '',
        infoUrl: 'https://clickhouse.com',
        infoText: 'Read more',
        ...{ 'data-testid': 'card' },
      });

      expect(screen.getByTestId('card')).not.toHaveAttribute('tabindex');
      await userEvent.tab();
      expect(screen.getByRole('link', { name: 'Read more' })).toHaveFocus();
    });

    it('stays focusable when the consumer makes the whole card clickable', async () => {
      renderCard({
        title: 'Clickable card',
        icon: 'warning',
        description: '',
        onClick: () => null,
        ...{ 'data-testid': 'card' },
      });

      expect(screen.getByTestId('card')).toHaveAttribute('tabindex', '0');
      await userEvent.tab();
      expect(screen.getByTestId('card')).toHaveFocus();
    });
  });
});
