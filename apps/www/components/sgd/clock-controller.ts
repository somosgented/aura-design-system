"use client";

import { useSyncExternalStore } from "react";
import {
  DEFAULT_SITE_TIMEZONE_ID,
  isSitePhase,
  isValidTimeZone,
  minutesInTimeZone,
  PHASE_PRESETS,
  phaseFromMinutes,
  SGD_CLOCK_STORAGE_KEY,
  SGD_TIMEZONE_STORAGE_KEY,
  SITE_TIME_ZONE,
  SSR_DEFAULT_PHASE,
  themeForPhase,
  type SitePhase,
} from "@/utils/sgd-phase";

export type SgdClockState = {
  minutes: number;
  phase: SitePhase;
  theme: "light" | "dark";
  manual: boolean;
  zoneId: string;
  timeZone: string;
  mounted: boolean;
};

export type SgdClockBoot = {
  t: number;
  manual: boolean;
  forced?: boolean;
  phase: SitePhase;
  owned: boolean;
  tz?: string;
  zoneId?: string;
};

declare global {
  interface Window {
    __sgdClock?: SgdClockBoot;
  }
}

const SERVER_SNAPSHOT: SgdClockState = {
  minutes: 840,
  phase: SSR_DEFAULT_PHASE,
  theme: "light",
  manual: false,
  zoneId: DEFAULT_SITE_TIMEZONE_ID,
  timeZone: SITE_TIME_ZONE,
  mounted: false,
};

let initialized = false;
let state: SgdClockState = SERVER_SNAPSHOT;
let activePhase: SitePhase = SSR_DEFAULT_PHASE;
let busy = false;
let pending: { phase: SitePhase; dir: number } | null = null;
let activeVt: ViewTransition | null = null;
const listeners = new Set<() => void>();

function readSavedTimeZone(): { id: string; tz: string } | null {
  try {
    const raw = JSON.parse(
      localStorage.getItem(SGD_TIMEZONE_STORAGE_KEY) || "null",
    ) as { id?: unknown; tz?: unknown } | null;
    if (raw && typeof raw.tz === "string" && isValidTimeZone(raw.tz)) {
      return {
        id:
          typeof raw.id === "string" && raw.id
            ? raw.id
            : DEFAULT_SITE_TIMEZONE_ID,
        tz: raw.tz,
      };
    }
  } catch {}
  return null;
}

function readSavedMinutes(): number | null {
  try {
    const raw = JSON.parse(
      localStorage.getItem(SGD_CLOCK_STORAGE_KEY) || "null",
    ) as { v?: unknown; m?: unknown } | null;
    if (
      raw &&
      raw.v === 2 &&
      typeof raw.m === "number" &&
      raw.m >= 0 &&
      raw.m < 1440
    ) {
      return Math.round(raw.m);
    }
  } catch {}
  return null;
}

function supportsViewTransition(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  const iosWebKit =
    /iP(hone|od|ad)/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (iosWebKit) return false;
  return (
    typeof document.startViewTransition === "function" &&
    typeof CSS !== "undefined" &&
    CSS.supports("selector(::view-transition)") &&
    CSS.supports("mask-image", "conic-gradient(red,blue)")
  );
}

function applyDomPhase(phase: SitePhase): void {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  const isDark = phase === "noche";
  html.setAttribute("data-phase", phase);
  html.setAttribute("data-theme", isDark ? "dark" : "light");
  html.classList.toggle("dark", isDark);
  html.classList.toggle("light", !isDark);
  html.style.colorScheme = isDark ? "dark" : "light";
  if (window.__sgdClock) {
    window.__sgdClock.phase = phase;
  }
}

function cancelViewTransition(): void {
  if (!activeVt) return;
  const vt = activeVt;
  activeVt = null;
  try {
    vt.skipTransition();
  } catch {}
  if (typeof document !== "undefined") {
    document.documentElement.classList.remove("vt-run", "vt-rev");
  }
  busy = false;
}

function transitionPhase(phase: SitePhase, dir: number, instant = false): void {
  if (phase === activePhase && !pending && !activeVt) return;
  if (
    instant ||
    typeof document === "undefined" ||
    document.hidden ||
    !supportsViewTransition()
  ) {
    pending = null;
    cancelViewTransition();
    activePhase = phase;
    applyDomPhase(phase);
    return;
  }
  if (busy) {
    pending = { phase, dir };
    return;
  }
  busy = true;
  const html = document.documentElement;
  html.classList.toggle("vt-rev", dir < 0);
  html.classList.add("vt-run");
  activePhase = phase;

  const finish = () => {
    html.classList.remove("vt-run", "vt-rev");
    busy = false;
    if (pending) {
      const next = pending;
      pending = null;
      if (next.phase !== activePhase) {
        transitionPhase(next.phase, next.dir);
      }
    }
  };

  try {
    const vt = document.startViewTransition(() => {
      applyDomPhase(phase);
    });
    activeVt = vt;
    vt.finished.finally(() => {
      if (activeVt === vt) {
        activeVt = null;
        finish();
      }
    });
  } catch {
    activeVt = null;
    applyDomPhase(phase);
    finish();
  }
}

function emit(): void {
  if (typeof window !== "undefined") {
    const boot = window.__sgdClock;
    if (boot) {
      boot.t = state.minutes;
      boot.manual = state.manual;
      boot.phase = state.phase;
      boot.tz = state.timeZone;
      boot.zoneId = state.zoneId;
      boot.owned = true;
    }
  }
  listeners.forEach((listener) => listener());
}

function updateState(
  nextMinutes: number,
  options: {
    manual?: boolean;
    zoneId?: string;
    timeZone?: string;
    save?: boolean;
    dir?: number;
    instant?: boolean;
  } = {},
): void {
  const normalized = ((Math.round(nextMinutes) % 1440) + 1440) % 1440;
  const prevMinutes = state.minutes;
  const nextPhase = phaseFromMinutes(normalized);
  const nextManual = options.manual ?? state.manual;
  const nextZoneId = options.zoneId ?? state.zoneId;
  const nextTimeZone = options.timeZone ?? state.timeZone;

  if (options.save) {
    try {
      localStorage.setItem(
        SGD_CLOCK_STORAGE_KEY,
        JSON.stringify({ m: normalized, v: 2 }),
      );
    } catch {}
  }

  state = {
    minutes: normalized,
    phase: nextPhase,
    theme: themeForPhase(nextPhase),
    manual: nextManual,
    zoneId: nextZoneId,
    timeZone: nextTimeZone,
    mounted: true,
  };

  let dir = options.dir;
  if (dir == null) {
    let diff = normalized - prevMinutes;
    if (diff > 720) diff -= 1440;
    if (diff < -720) diff += 1440;
    dir = diff >= 0 ? 1 : -1;
  }

  transitionPhase(nextPhase, dir, options.instant);
  emit();
}

export function ensureSgdClockInitialized(): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  const savedTz = readSavedTimeZone();
  const boot = window.__sgdClock;

  let zoneId = boot?.zoneId ?? savedTz?.id ?? DEFAULT_SITE_TIMEZONE_ID;
  let timeZone =
    boot?.tz && isValidTimeZone(boot.tz)
      ? boot.tz
      : (savedTz?.tz ?? SITE_TIME_ZONE);

  const savedMinutes = readSavedMinutes();
  const forcedPhaseAttr = document.documentElement.getAttribute("data-phase");
  const initialManual = Boolean(
    boot?.manual || boot?.forced || savedMinutes != null,
  );
  const initialMinutes =
    boot && typeof boot.t === "number"
      ? ((Math.round(boot.t) % 1440) + 1440) % 1440
      : savedMinutes != null
        ? savedMinutes
        : minutesInTimeZone(new Date(), timeZone);

  const initialPhase =
    boot?.phase && isSitePhase(boot.phase)
      ? boot.phase
      : isSitePhase(forcedPhaseAttr) && initialManual
        ? forcedPhaseAttr
        : phaseFromMinutes(initialMinutes);

  if (!isValidTimeZone(timeZone)) {
    timeZone = SITE_TIME_ZONE;
    zoneId = DEFAULT_SITE_TIMEZONE_ID;
  }

  window.__sgdClock = {
    t: initialMinutes,
    manual: initialManual,
    forced: Boolean(boot?.forced),
    phase: initialPhase,
    owned: true,
    tz: timeZone,
    zoneId,
  };

  activePhase = initialPhase;
  applyDomPhase(initialPhase);

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("theme-motion", "motion");
  }

  state = {
    minutes: initialMinutes,
    phase: initialPhase,
    theme: themeForPhase(initialPhase),
    manual: initialManual,
    zoneId,
    timeZone,
    mounted: true,
  };

  window.setInterval(() => {
    if (!state.manual) {
      const nowMin = minutesInTimeZone(new Date(), state.timeZone);
      if (nowMin !== state.minutes) {
        updateState(nowMin, { manual: false, dir: 1 });
      }
    }
  }, 20000);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !state.manual) {
      const nowMin = minutesInTimeZone(new Date(), state.timeZone);
      if (nowMin !== state.minutes) {
        updateState(nowMin, { manual: false, dir: 1 });
      }
    }
  });

  window.addEventListener("storage", (event) => {
    if (
      event.key !== SGD_CLOCK_STORAGE_KEY &&
      event.key !== SGD_TIMEZONE_STORAGE_KEY
    ) {
      return;
    }
    const nextTz = readSavedTimeZone();
    const nextManualMin = readSavedMinutes();
    const resolvedTz = nextTz?.tz ?? SITE_TIME_ZONE;
    const resolvedZoneId = nextTz?.id ?? DEFAULT_SITE_TIMEZONE_ID;
    if (nextManualMin != null) {
      updateState(nextManualMin, {
        manual: true,
        zoneId: resolvedZoneId,
        timeZone: resolvedTz,
        instant: true,
      });
    } else {
      updateState(minutesInTimeZone(new Date(), resolvedTz), {
        manual: false,
        zoneId: resolvedZoneId,
        timeZone: resolvedTz,
        instant: true,
      });
    }
  });
}

export function setSgdClockMinutes(
  minutes: number,
  options?: { dir?: number; instant?: boolean },
): void {
  ensureSgdClockInitialized();
  updateState(minutes, {
    manual: true,
    save: true,
    dir: options?.dir,
    instant: options?.instant,
  });
}

export function setSgdClockPhase(phase: SitePhase): void {
  const preset = PHASE_PRESETS.find((item) => item.phase === phase);
  if (!preset) return;
  setSgdClockMinutes(preset.minutes);
}

export function setSgdClockTimeZone(zoneId: string, timeZone: string): void {
  ensureSgdClockInitialized();
  if (!isValidTimeZone(timeZone)) return;
  try {
    localStorage.setItem(
      SGD_TIMEZONE_STORAGE_KEY,
      JSON.stringify({ id: zoneId, tz: timeZone }),
    );
    localStorage.removeItem(SGD_CLOCK_STORAGE_KEY);
  } catch {}
  updateState(minutesInTimeZone(new Date(), timeZone), {
    manual: false,
    zoneId,
    timeZone,
  });
}

export function resetSgdClockToRealTime(): void {
  ensureSgdClockInitialized();
  try {
    localStorage.removeItem(SGD_CLOCK_STORAGE_KEY);
  } catch {}
  updateState(minutesInTimeZone(new Date(), state.timeZone), {
    manual: false,
  });
}

export function subscribeSgdClock(listener: () => void): () => void {
  ensureSgdClockInitialized();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSgdClockSnapshot(): SgdClockState {
  ensureSgdClockInitialized();
  return state;
}

export function getSgdClockServerSnapshot(): SgdClockState {
  return SERVER_SNAPSHOT;
}

export function useSgdClock() {
  const clock = useSyncExternalStore(
    subscribeSgdClock,
    getSgdClockSnapshot,
    getSgdClockServerSnapshot,
  );

  return {
    ...clock,
    setMinutes: setSgdClockMinutes,
    setPhase: setSgdClockPhase,
    setTimeZone: setSgdClockTimeZone,
    resetToRealTime: resetSgdClockToRealTime,
  };
}
