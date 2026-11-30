import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CardPromotion, CardPromotionProps } from '@/components/CardPromotion';
import { renderCUI } from '@/utils/test-utils';

describe('CardPromo Component', () => {
  describe('Promotional card', () => {
    const renderCard = (props: CardPromotionProps) =>
      renderCUI(<CardPromotion {...props} />);

    it('should render the label', () => {
      const label = 'Test card component';
      renderCard({
        label,
        icon: 'star',
      });

      expect(screen.getByText(label)).toBeDefined();
    });

    it('renders the dismiss button with type="button" so it does not submit a form', () => {
      renderCard({
        label: 'Dismissible card',
        icon: 'star',
        dismissible: true,
      });

      expect(screen.getByTestId('click-alert-dismiss-button')).toHaveAttribute(
        'type',
        'button'
      );
    });

    it('names the dismiss button "Close" and keeps both icons decorative', () => {
      renderCard({
        label: 'Dismissible card',
        icon: 'star',
        dismissible: true,
      });

      const button = screen.getByRole('button', { name: 'Close' });
      expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
      expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });

    it('dismisses from the keyboard', async () => {
      renderCard({
        label: 'Dismissible card',
        icon: 'star',
        dismissible: true,
      });

      await userEvent.tab();
      expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
      await userEvent.keyboard('{Enter}');

      expect(screen.queryByText('Dismissible card')).not.toBeInTheDocument();
    });
  });
});
