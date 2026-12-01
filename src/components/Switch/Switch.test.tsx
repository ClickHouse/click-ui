import { fireEvent } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRef } from 'react';
import { Switch } from '@/components/Switch';
import { renderCUI } from '@/utils/test-utils';

const switchCss = readFileSync(join(__dirname, 'Switch.module.css'), 'utf8');

describe('Switch', () => {
  it('renders a switch named by its label and reflects checked', () => {
    const { getByRole } = renderCUI(
      <Switch
        checked
        label="Dark mode"
      />
    );
    const control = getByRole('switch', { name: 'Dark mode' });
    expect(control).toBeChecked();
    expect(control).toHaveAttribute('data-checked');
  });

  it('calls onCheckedChange with the next value on click', () => {
    const onCheckedChange = vi.fn();
    const { getByRole } = renderCUI(
      <Switch
        checked={false}
        label="Dark mode"
        onCheckedChange={onCheckedChange}
      />
    );
    fireEvent.click(getByRole('switch'));
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange.mock.calls[0][0]).toBe(true);
  });

  it('does not change when disabled', () => {
    const onCheckedChange = vi.fn();
    const { getByRole } = renderCUI(
      <Switch
        checked={false}
        disabled
        label="Dark mode"
        onCheckedChange={onCheckedChange}
      />
    );
    const control = getByRole('switch');
    expect(control).toBeDisabled();
    fireEvent.click(control);
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('forwards ref and id to the control', () => {
    const ref = createRef<HTMLButtonElement>();
    const { getByRole } = renderCUI(
      <Switch
        ref={ref}
        id="dark"
        checked={false}
        label="Dark mode"
      />
    );
    expect(ref.current).toBe(getByRole('switch'));
    expect(getByRole('switch')).toHaveAttribute('id', 'dark');
  });

  it('is named by a string label', () => {
    const { getByRole } = renderCUI(
      <Switch
        checked={false}
        label="Dark mode"
      />
    );
    const control = getByRole('switch', { name: 'Dark mode' });
    expect(control).not.toHaveAttribute('aria-label');
  });

  it('is named by the text of a JSX label', () => {
    const { getByRole } = renderCUI(
      <Switch
        checked={false}
        label={
          <span>
            Dark <strong>mode</strong>
          </span>
        }
      />
    );
    expect(getByRole('switch', { name: 'Dark mode' })).toBeInTheDocument();
  });

  it('keeps a consumer aria-label and aria-labelledby', () => {
    const { getByRole } = renderCUI(
      <>
        <span id="theme-heading">Theme</span>
        <Switch
          checked={false}
          aria-label="Use dark mode"
        />
        <Switch
          checked={false}
          label="Dark mode"
          aria-labelledby="theme-heading"
        />
      </>
    );
    expect(getByRole('switch', { name: 'Use dark mode' })).toBeInTheDocument();
    expect(getByRole('switch', { name: 'Theme' })).toBeInTheDocument();
  });

  // jsdom applies no CSS Modules and has no layout (`offsetParent` is always
  // null), so check the two halves: the hidden input is a child of the wrapper,
  // and the wrapper's rule positions it.
  it('keeps the hidden form input inside its positioned wrapper', () => {
    const { getByRole } = renderCUI(
      <Switch
        checked={false}
        label="Dark mode"
      />
    );
    const wrapper = getByRole('switch').parentElement;
    const input = wrapper?.querySelector('input[type="checkbox"]');
    expect(input?.parentElement).toBe(wrapper);
    expect(input).toHaveStyle({ position: 'absolute' });
    expect(wrapper?.className).toMatch(/wrapper/);
    expect(switchCss).toMatch(/\.wrapper\.wrapper \{[^}]*position: relative;/);
  });

  it('turns the thumb transition off for reduced motion', () => {
    expect(switchCss).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.switch__thumb \{\s*transition: none;/
    );
  });
});
