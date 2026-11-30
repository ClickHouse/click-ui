'use client';

import { TooltipConfigContext } from '@/components/Tooltip/TooltipConfigContext';
import { ToastProvider } from '@/components/Toast/Toast';
import type { ToastProviderProps } from '@/components/Toast/Toast.types';
import { THEMES, themes } from '@/theme/theme.core';
import type { ThemeName } from '@/theme/theme.types';
import { ThemeContext } from '@/theme/ThemeContext';
import { ReactNode, useEffect, useMemo } from 'react';
import { setRootThemeAttribute, removeRootThemeAttribute } from '@/utils/dom';
import { CUI_THEME_STORAGE_KEY } from '@/utils/localStorage';
import { isValidThemeName, getFallbackThemeName } from '@/theme/theme.utils';

import '@/theme/styles/tokens-light.css';
import '@/theme/styles/tokens-dark.css';
import '@/theme/styles/global.css';

interface TooltipProviderConfig {
  /** Milliseconds the pointer rests on a trigger before its tooltip opens. */
  delayDuration?: number;
  /**
   * @deprecated No effect. Moving between tooltips without the delay is handled by the tooltips themselves.
   */
  skipDelayDuration?: number;
  /**
   * @deprecated No effect. Tooltip content always stays open while the pointer is over it.
   */
  disableHoverableContent?: boolean;
}

interface Props {
  config?: {
    tooltip?: TooltipProviderConfig;
    toast?: Omit<ToastProviderProps, 'children'>;
  };
  theme: ThemeName;
  children: ReactNode;
  persistTheme?: boolean;
  storageKey?: string;
}

export const ClickUIProvider = ({
  children,
  theme,
  config = {},
  persistTheme = true,
  storageKey = CUI_THEME_STORAGE_KEY,
}: Props) => {
  const { toast = {}, tooltip = {} } = config;
  const { delayDuration } = tooltip;
  const tooltipConfig = useMemo(() => ({ delayDuration }), [delayDuration]);
  const hasValidTheme = isValidThemeName(theme);
  const safeTheme = getFallbackThemeName(theme);

  useEffect(() => {
    if (!hasValidTheme) {
      console.warn(
        `[Click UI] Unknown theme! Please use one of ${Object.keys(THEMES).join(', ')} theme instead. Falling back to 'light' theme.`
      );
    }
  }, [theme, hasValidTheme]);

  useEffect(() => {
    setRootThemeAttribute(safeTheme);

    return () => {
      removeRootThemeAttribute();
    };
  }, [safeTheme]);

  useEffect(() => {
    if (!persistTheme) {
      return;
    }

    try {
      localStorage.setItem(storageKey, safeTheme);
    } catch {
      console.warn('LocalStorage is not available!');
    }
  }, [safeTheme, persistTheme, storageKey]);

  return (
    <ThemeContext.Provider value={themes[safeTheme]}>
      <ToastProvider {...toast}>
        <TooltipConfigContext.Provider value={tooltipConfig}>
          {children}
        </TooltipConfigContext.Provider>
      </ToastProvider>
    </ThemeContext.Provider>
  );
};
