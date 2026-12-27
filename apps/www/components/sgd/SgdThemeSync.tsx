"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";
import { useSgdClock } from "./clock-controller";

export function SgdThemeSync() {
  const { theme, mounted } = useSgdClock();
  const { setTheme, theme: currentTheme } = useTheme();

  useEffect(() => {
    if (!mounted) return;
    if (currentTheme !== theme) {
      setTheme(theme);
    }
  }, [mounted, theme, currentTheme, setTheme]);

  return null;
}
