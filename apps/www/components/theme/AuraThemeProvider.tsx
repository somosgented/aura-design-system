"use client";

import { useLayoutEffect, type ReactNode } from "react";

import { useSgdClock } from "@/components/sgd/clock-controller";
import {
  armThemeColorTransition,
  consumePaintAppearance,
  consumeThemeTransitionRequest,
  syncDocumentTheme,
  useAuraThemeColors,
} from "@/hooks/use-aura-theme-colors";

export function AuraThemeProvider({ children }: { children: ReactNode }) {
  const { theme: clockTheme, mounted } = useSgdClock();
  const { themeColors } = useAuraThemeColors();

  useLayoutEffect(() => {
    if (!mounted) return;
    const mode = consumePaintAppearance(clockTheme);
    if (!mode) return;
    if (consumeThemeTransitionRequest()) armThemeColorTransition();
    syncDocumentTheme(mode, themeColors);
  }, [mounted, clockTheme, themeColors]);

  return children;
}
