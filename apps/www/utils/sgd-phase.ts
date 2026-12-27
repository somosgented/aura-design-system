export const SITE_TIME_ZONE = "America/Bogota";
export const DEFAULT_SITE_TIMEZONE_ID = "co";
export const SGD_CLOCK_STORAGE_KEY = "sgd-clock";
export const SGD_TIMEZONE_STORAGE_KEY = "sgd-clock-tz";

export const SITE_PHASES = ["manana", "tarde", "sunset", "noche"] as const;

export type SitePhase = (typeof SITE_PHASES)[number];

export const SSR_DEFAULT_PHASE: SitePhase = "tarde";

export type PhasePreset = {
  phase: SitePhase;
  minutes: number;
  labelEs: string;
  labelEn: string;
};

export const PHASE_PRESETS: readonly PhasePreset[] = [
  { phase: "manana", minutes: 480, labelEs: "Mañana", labelEn: "Morning" },
  { phase: "tarde", minutes: 840, labelEs: "Tarde", labelEn: "Afternoon" },
  { phase: "sunset", minutes: 1110, labelEs: "Atardecer", labelEn: "Sunset" },
  { phase: "noche", minutes: 1290, labelEs: "Noche", labelEn: "Night" },
] as const;

export type SgdTimezoneOption = {
  id: string;
  timeZone: string;
  labelEs: string;
  labelEn: string;
};

export const SGD_TIMEZONE_PRESETS: readonly SgdTimezoneOption[] = [
  {
    id: "co",
    timeZone: "America/Bogota",
    labelEs: "Colombia · Bogotá",
    labelEn: "Colombia · Bogotá",
  },
  {
    id: "mx",
    timeZone: "America/Mexico_City",
    labelEs: "México · CDMX",
    labelEn: "Mexico · Mexico City",
  },
  {
    id: "pe",
    timeZone: "America/Lima",
    labelEs: "Perú · Lima",
    labelEn: "Peru · Lima",
  },
  {
    id: "cl",
    timeZone: "America/Santiago",
    labelEs: "Chile · Santiago",
    labelEn: "Chile · Santiago",
  },
  {
    id: "ar",
    timeZone: "America/Argentina/Buenos_Aires",
    labelEs: "Argentina · Buenos Aires",
    labelEn: "Argentina · Buenos Aires",
  },
  {
    id: "br",
    timeZone: "America/Sao_Paulo",
    labelEs: "Brasil · São Paulo",
    labelEn: "Brazil · São Paulo",
  },
  {
    id: "us-ny",
    timeZone: "America/New_York",
    labelEs: "EE. UU. · Nueva York",
    labelEn: "United States · New York",
  },
  {
    id: "us-la",
    timeZone: "America/Los_Angeles",
    labelEs: "EE. UU. · Los Ángeles",
    labelEn: "United States · Los Angeles",
  },
  {
    id: "es",
    timeZone: "Europe/Madrid",
    labelEs: "España · Madrid",
    labelEn: "Spain · Madrid",
  },
  {
    id: "gb",
    timeZone: "Europe/London",
    labelEs: "Reino Unido · Londres",
    labelEn: "United Kingdom · London",
  },
  {
    id: "jp",
    timeZone: "Asia/Tokyo",
    labelEs: "Japón · Tokio",
    labelEn: "Japan · Tokyo",
  },
  {
    id: "utc",
    timeZone: "UTC",
    labelEs: "UTC · Tiempo universal",
    labelEn: "UTC · Coordinated Universal",
  },
] as const;

export function isSitePhase(
  value: string | null | undefined,
): value is SitePhase {
  return (
    value === "manana" ||
    value === "tarde" ||
    value === "sunset" ||
    value === "noche"
  );
}

export function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-GB", { timeZone });
    return true;
  } catch {
    return false;
  }
}

export function phaseFromMinutes(totalMinutes: number): SitePhase {
  const t = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  if (t >= 360 && t < 660) return "manana";
  if (t >= 660 && t < 1020) return "tarde";
  if (t >= 1020 && t < 1170) return "sunset";
  return "noche";
}

export function minutesInTimeZone(
  date: Date,
  timeZone = SITE_TIME_ZONE,
): number {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(date);

    let hour = 0;
    let minute = 0;
    for (const part of parts) {
      if (part.type === "hour") hour = Number.parseInt(part.value, 10);
      if (part.type === "minute") minute = Number.parseInt(part.value, 10);
    }
    if (hour === 24) hour = 0;
    return hour * 60 + minute;
  } catch {
    return date.getHours() * 60 + date.getMinutes();
  }
}

export function phaseForDate(
  date: Date = new Date(),
  timeZone = SITE_TIME_ZONE,
): SitePhase {
  return phaseFromMinutes(minutesInTimeZone(date, timeZone));
}

export function themeForPhase(phase: SitePhase): "light" | "dark" {
  return phase === "noche" ? "dark" : "light";
}

export function phaseLabel(phase: SitePhase, english = false): string {
  const preset = PHASE_PRESETS.find((item) => item.phase === phase);
  if (!preset) return phase;
  return english ? preset.labelEn : preset.labelEs;
}

export function formatMinutes(minutes: number, english = false): string {
  const t = ((Math.round(minutes) % 1440) + 1440) % 1440;
  const h = Math.floor(t / 60);
  const m = t % 60;
  const am = h < 12;
  const suffix = english ? (am ? " AM" : " PM") : am ? " a. m." : " p. m.";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")}${suffix}`;
}

export function getTimeZoneOffsetMinutes(date: Date, timeZone: string): number {
  try {
    const utcDate = new Date(
      date.toLocaleString("en-US", { timeZone: "UTC" }),
    );
    const tzDate = new Date(date.toLocaleString("en-US", { timeZone }));
    return Math.round((tzDate.getTime() - utcDate.getTime()) / 60000);
  } catch {
    return -date.getTimezoneOffset();
  }
}

export function formatUtcOffset(offsetMinutes: number): string {
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const abs = Math.abs(offsetMinutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  if (m === 0) return `UTC${sign}${h}`;
  return `UTC${sign}${h}:${String(m).padStart(2, "0")}`;
}

export function findTimezonePreset(
  zoneId?: string | null,
  timeZone?: string | null,
): SgdTimezoneOption | null {
  if (zoneId) {
    const byId = SGD_TIMEZONE_PRESETS.find((item) => item.id === zoneId);
    if (byId) return byId;
  }
  if (timeZone) {
    const byTz = SGD_TIMEZONE_PRESETS.find(
      (item) => item.timeZone === timeZone,
    );
    if (byTz) return byTz;
  }
  return null;
}
