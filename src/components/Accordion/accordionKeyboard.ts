import { KeyboardEvent } from 'react';

const ROOT = '[data-slot="accordion"]';
const TRIGGER = '[data-slot="accordion-trigger"]';

interface AccordionKeyboardOptions {
  orientation?: 'horizontal' | 'vertical';
  dir?: 'ltr' | 'rtl';
}

const isDisabled = (trigger: HTMLElement) =>
  trigger.matches(':disabled') || trigger.getAttribute('aria-disabled') === 'true';

/**
 * Moves focus between the headers of an accordion, as the WAI-ARIA APG
 * Accordion pattern suggests: the arrow keys along the orientation go to the
 * next and previous header and wrap, Home and End go to the first and last.
 * Disabled headers are skipped. Keys pressed anywhere but on a header of this
 * accordion, such as inside an open panel, are left alone.
 */
export const handleAccordionKeyDown = (
  event: KeyboardEvent<HTMLElement>,
  { orientation = 'vertical', dir = 'ltr' }: AccordionKeyboardOptions = {}
) => {
  if (
    event.defaultPrevented ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  ) {
    return;
  }
  const root = event.currentTarget;
  const target = event.target;
  if (
    !(target instanceof HTMLElement) ||
    !target.matches(TRIGGER) ||
    target.closest(ROOT) !== root
  ) {
    return;
  }

  const [nextKey, previousKey] =
    orientation === 'vertical'
      ? ['ArrowDown', 'ArrowUp']
      : dir === 'rtl'
        ? ['ArrowLeft', 'ArrowRight']
        : ['ArrowRight', 'ArrowLeft'];
  if (![nextKey, previousKey, 'Home', 'End'].includes(event.key)) {
    return;
  }

  // A nested accordion's headers belong to that accordion.
  const triggers = Array.from(root.querySelectorAll<HTMLElement>(TRIGGER)).filter(
    trigger => trigger.closest(ROOT) === root
  );
  const enabled = triggers.filter(trigger => !isDisabled(trigger));
  if (enabled.length === 0) {
    return;
  }
  event.preventDefault();

  let destination: HTMLElement | undefined;
  if (event.key === 'Home') {
    destination = enabled[0];
  } else if (event.key === 'End') {
    destination = enabled[enabled.length - 1];
  } else {
    const step = event.key === nextKey ? 1 : -1;
    const start = triggers.indexOf(target);
    for (let offset = 1; offset <= triggers.length && !destination; offset++) {
      const candidate =
        triggers[(start + step * offset + triggers.length * offset) % triggers.length];
      if (!isDisabled(candidate)) {
        destination = candidate;
      }
    }
  }
  destination?.focus();
};
