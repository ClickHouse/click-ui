import { createContext } from 'react';

export interface TooltipConfig {
  /** Milliseconds the pointer rests on a trigger before its tooltip opens. */
  delayDuration?: number;
}

/** Defaults for every Tooltip under `ClickUIProvider` (`config.tooltip`). */
export const TooltipConfigContext = createContext<TooltipConfig>({});
