import { Badge } from '@/components/Badge';
import userEvent from '@testing-library/user-event';
import { renderCUI } from '@/utils/test-utils';

describe('Badge', () => {
  test('given a text, should render ellipsed badge', () => {
    const text = 'text to render';
    const rendered = renderCUI(<Badge text={text} />, 'light');

    expect(rendered.getByText(text).textContent).toEqual(text);
    expect(rendered.queryByTestId('ellipsed-badge-content')).not.toBeNull();
    expect(rendered.queryByTestId('ellipsed-icon-wrapper-text')).not.toBeNull();
    expect(rendered.queryByTestId('normal-badge-content')).toBeNull();
    expect(rendered.queryByTestId('normal-icon-wrapper-text')).toBeNull();
  });
  test('given a text, should render normal badge when ellipsisContent is false', () => {
    const text = 'text to render';
    const rendered = renderCUI(
      <Badge
        text={text}
        ellipsisContent={false}
      />,
      'light'
    );

    expect(rendered.getByText(text).textContent).toEqual(text);
    expect(rendered.queryByTestId('ellipsed-badge-content')).toBeNull();
    expect(rendered.queryByTestId('ellipsed-icon-wrapper-text')).toBeNull();
    expect(rendered.queryByTestId('normal-badge-content')).not.toBeNull();
    expect(rendered.queryByTestId('normal-icon-wrapper-text')).not.toBeNull();
  });

  test('a dismissible badge exposes a "Close" button with a decorative icon', () => {
    const { getByRole, queryByRole } = renderCUI(
      <Badge
        text="production"
        dismissible
        onClose={() => undefined}
      />
    );

    const button = getByRole('button', { name: 'Close' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(queryByRole('img')).not.toBeInTheDocument();
  });

  test('the close button calls onClose on click and from the keyboard', async () => {
    const onClose = vi.fn();
    const { getByRole } = renderCUI(
      <Badge
        text="production"
        dismissible
        onClose={onClose}
      />
    );

    await userEvent.click(getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);

    getByRole('button', { name: 'Close' }).focus();
    await userEvent.keyboard('{Enter}');
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  test('closeElement="span" is pointer-only and hidden from assistive technology', async () => {
    const onClose = vi.fn();
    const { getByTestId } = renderCUI(
      <Badge
        text="production"
        dismissible
        onClose={onClose}
        closeElement="span"
      />
    );

    const content = getByTestId('ellipsed-badge-content');
    const dismiss = content.lastElementChild as HTMLElement;
    expect(dismiss).toHaveAttribute('aria-hidden', 'true');
    expect(dismiss).not.toHaveAttribute('role');
    expect(dismiss).not.toHaveAttribute('aria-label');
    expect(content.querySelector('button, [tabindex]')).toBeNull();
    await userEvent.tab();
    expect(document.body).toHaveFocus();

    await userEvent.click(dismiss);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('a badge that is not dismissible renders no button', () => {
    const { queryByRole } = renderCUI(<Badge text="production" />);

    expect(queryByRole('button')).not.toBeInTheDocument();
  });
});
