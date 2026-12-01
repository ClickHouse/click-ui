import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderCUI } from '@/utils/test-utils';
import { CardPrimary, CardPrimaryProps } from '@/components/CardPrimary';

describe('CardPrimary Component', () => {
  describe('Primary card', () => {
    const renderCard = (props: CardPrimaryProps) => renderCUI(<CardPrimary {...props} />);

    afterEach(() => {
      vitest.restoreAllMocks();
    });

    it('should render the title', () => {
      const title = 'Test card component';
      renderCard({
        title,
        icon: 'warning',
        description: '',
        infoUrl: '',
        infoText: '',
      });

      expect(screen.getByText(title)).toBeDefined();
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

      expect(screen.getByText(description)).toBeDefined();
    });
    it('should render button when the infoUrl is provided', () => {
      const description = 'This is the card description';
      const { queryByRole } = renderCard({
        icon: 'warning',
        title: '',
        description,
        infoUrl: 'test',
        infoText: 'test',
      });

      expect(queryByRole('button')).not.toBeNull();
    });
    it('should not render button when the infoUrl is provided and length is 0', () => {
      const description = 'This is the card description';
      const { queryByRole } = renderCard({
        icon: 'warning',
        title: '',
        description,
        infoUrl: '',
        infoText: '',
      });

      expect(queryByRole('button')).toBeNull();
    });

    it('should render button when onButtonClick is provided', () => {
      const description = 'This is the card description';
      const { queryByRole } = renderCard({
        icon: 'warning',
        title: '',
        description,
        onButtonClick: () => null,
        infoText: 'test1',
      });

      expect(queryByRole('button')).not.toBeNull();
    });

    it('should render the top badge', () => {
      const topBadgeText = 'TopBadge';
      const { queryAllByText } = renderCard({
        topBadgeText: topBadgeText,
        icon: 'warning',
        title: '',
        onButtonClick: () => null,
        infoText: 'test1',
      });

      expect(queryAllByText(topBadgeText).length).toEqual(1);
    });

    it('should not render the top badge', () => {
      const { queryAllByTestId } = renderCard({
        icon: 'warning',
        title: '',
        onButtonClick: () => null,
        infoText: 'test1',
      });

      expect(queryAllByTestId('card-top-badge').length).toEqual(0);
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

    it('should open infoUrl in a new tab without exposing window.opener', async () => {
      const windowOpenSpy = vitest.spyOn(window, 'open').mockImplementation(() => null);
      const { getByRole } = renderCard({
        icon: 'warning',
        title: 'Test Card',
        description: '',
        infoUrl: 'https://example.com',
        infoText: 'Learn more',
      });

      await userEvent.click(getByRole('button'));

      expect(windowOpenSpy).toHaveBeenCalledTimes(1);
      expect(windowOpenSpy).toHaveBeenCalledWith(
        'https://example.com',
        '_blank',
        'noopener'
      );
    });

    it('should open a relative infoUrl', async () => {
      const windowOpenSpy = vitest.spyOn(window, 'open').mockImplementation(() => null);
      const { getByRole } = renderCard({
        icon: 'warning',
        title: 'Test Card',
        description: '',
        infoUrl: '/docs/getting-started',
        infoText: 'Learn more',
      });

      await userEvent.click(getByRole('button'));

      expect(windowOpenSpy).toHaveBeenCalledTimes(1);
      expect(windowOpenSpy).toHaveBeenCalledWith(
        '/docs/getting-started',
        '_blank',
        'noopener'
      );
    });

    it('should not open a non-http(s) infoUrl', async () => {
      const windowOpenSpy = vitest.spyOn(window, 'open').mockImplementation(() => null);
      const { getByRole } = renderCard({
        icon: 'warning',
        title: 'Test Card',
        description: '',
        infoUrl: 'javascript:alert(1)',
        infoText: 'Learn more',
      });
      const warnSpy = vitest.spyOn(console, 'warn').mockImplementation(() => undefined);

      await userEvent.click(getByRole('button'));

      expect(windowOpenSpy).not.toHaveBeenCalled();
      expect(warnSpy).toHaveBeenCalledTimes(1);
      expect(warnSpy.mock.calls[0][0]).toContain('javascript:alert(1)');
    });

    describe('tab order', () => {
      it('is not a Tab stop on its own: Tab goes straight to the button inside', async () => {
        const { getByTestId, getByRole } = renderCard({
          icon: 'warning',
          title: 'Test Card',
          description: '',
          infoText: 'Learn more',
          onButtonClick: () => null,
          ...{ 'data-testid': 'card' },
        });

        expect(getByTestId('card')).not.toHaveAttribute('tabindex');
        await userEvent.tab();
        expect(getByRole('button', { name: 'Learn more' })).toHaveFocus();
      });

      it('stays focusable when the consumer makes the whole card clickable', async () => {
        const { getByTestId } = renderCard({
          icon: 'warning',
          title: 'Selectable card',
          description: '',
          onClick: () => null,
          ...{ 'data-testid': 'card' },
        });

        expect(getByTestId('card')).toHaveAttribute('tabindex', '0');
        await userEvent.tab();
        expect(getByTestId('card')).toHaveFocus();
      });

      it('honors a consumer tabIndex', () => {
        const { getByTestId } = renderCard({
          icon: 'warning',
          title: 'Test Card',
          description: '',
          tabIndex: -1,
          ...{ 'data-testid': 'card' },
        });

        expect(getByTestId('card')).toHaveAttribute('tabindex', '-1');
      });
    });
  });
});
