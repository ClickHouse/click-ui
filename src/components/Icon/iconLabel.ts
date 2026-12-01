import { useEffect, useRef } from 'react';

/**
 * Turns an icon token name into words: `dots-vertical` becomes `Dots vertical`.
 * Only a last-resort accessible name for an icon-only control; a token name
 * describes the glyph, not what the control does.
 */
export const getIconLabel = (icon: string): string => {
  const words = icon.replace(/[-_]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

// Bundlers replace `process.env.NODE_ENV`; where nothing defines `process`
// (an unbundled browser load) this is false, so the warning stays silent.
const isDevelopment =
  typeof process !== 'undefined' && process.env.NODE_ENV !== 'production';

/**
 * Logs `message` with `console.warn` once per component instance, in
 * development builds only. Pass `undefined` when there is nothing to report.
 */
export const useDevWarning = (message: string | undefined): void => {
  const hasWarned = useRef(false);

  useEffect(() => {
    if (!isDevelopment || !message || hasWarned.current) {
      return;
    }
    hasWarned.current = true;
    console.warn(message);
  }, [message]);
};
