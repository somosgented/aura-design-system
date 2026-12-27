"use client";

import {
  ArrowLeftIcon,
  CheckIcon,
  ChevronRightIcon,
  CounterClockwiseClockIcon,
  Cross2Icon,
  GlobeIcon,
} from "@radix-ui/react-icons";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { createPortal } from "react-dom";

import { cn } from "@/utils/class-names";
import {
  DEFAULT_SITE_TIMEZONE_ID,
  findTimezonePreset,
  formatMinutes,
  formatUtcOffset,
  getTimeZoneOffsetMinutes,
  PHASE_PRESETS,
  phaseLabel,
  SGD_TIMEZONE_PRESETS,
  SITE_TIME_ZONE,
} from "@/utils/sgd-phase";
import {
  resetSgdClockToRealTime,
  setSgdClockMinutes,
  setSgdClockTimeZone,
  useSgdClock,
} from "./clock-controller";
import { ClockDial, SkyMoon, SkySun } from "./ClockIcons";

const SKY_STOPS: readonly [string, string][] = [
  ["0", "#1d1b3d"],
  [".2", "#2b2858"],
  [".25", "#9fb4d6"],
  [".33", "#d6e3f2"],
  [".46", "#fbe6c2"],
  [".7", "#fbe0b4"],
  [".74", "#f6a27c"],
  [".79", "#c46a8c"],
  [".82", "#3b3170"],
  ["1", "#1d1b3d"],
];

function buildArc(sign: 1 | -1): string {
  const points: string[] = [];
  for (let i = 0; i <= 72; i += 1) {
    const x = (i * 320) / 72;
    const y = 70 + sign * 46 * Math.cos((Math.PI * x) / 160);
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return points.join(" ");
}

const MOON_PATH = buildArc(1);
const SUN_PATH = buildArc(-1);
const TICKS = ["0 h", "6 h", "12 h", "18 h", "24 h"] as const;

function skyBodyPosition(minutes: number) {
  const t = ((minutes % 1440) + 1440) % 1440;
  const sun = t >= 330 && t < 1170;
  const offset = sun ? 360 : 1080;
  return {
    x: (t / 1440) * 100,
    y:
      ((70 -
        46 *
          Math.sin(
            (Math.PI * ((((t - offset) % 1440) + 1440) % 1440)) / 720,
          )) /
        112) *
      100,
    sun,
  };
}

function getBrowserTimeZone(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    return null;
  }
}

export type ClockControls = {
  time: string;
  label: string;
  open: () => void;
};

export type SgdClockProps = {
  children?: (controls: ClockControls) => React.ReactNode;
  locale?: string;
  compact?: boolean;
  placement?: "header" | "sidebar";
  showTimeZone?: boolean;
  className?: string;
};

export function SgdClock({
  children,
  locale,
  compact = false,
  placement = "header",
  showTimeZone = true,
  className,
}: SgdClockProps) {
  const clock = useSgdClock();
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"hour" | "zone">("hour");
  const [isSheet, setIsSheet] = useState(false);
  const [coords, setCoords] = useState<{ left: number; top: number } | null>(
    null,
  );
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);
  const skyRef = useRef<HTMLDivElement | null>(null);
  const dragIdRef = useRef<number | null>(null);
  const uid = useId().replace(/:/g, "");

  const english =
    locale != null
      ? /^en(-|$)/i.test(locale)
      : clock.mounted &&
        typeof document !== "undefined" &&
        /^en(-|$)/i.test(document.documentElement.lang);

  const timeText = clock.mounted ? formatMinutes(clock.minutes, english) : "–";
  const phaseText = clock.mounted ? phaseLabel(clock.phase, english) : "–";
  const titleText = english ? "Site time" : "Hora del sitio";

  const browserTz = useMemo(
    () => (clock.mounted ? getBrowserTimeZone() : null),
    [clock.mounted],
  );

  const nowDate = useMemo(
    () => new Date(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [open, clock.timeZone],
  );

  const activePreset = useMemo(
    () => findTimezonePreset(clock.zoneId, clock.timeZone),
    [clock.zoneId, clock.timeZone],
  );
  const activeOffsetLabel = formatUtcOffset(
    getTimeZoneOffsetMinutes(nowDate, clock.timeZone),
  );
  const activeZoneLabel = activePreset
    ? english
      ? activePreset.labelEn
      : activePreset.labelEs
    : clock.timeZone;

  const updatePosition = useCallback(() => {
    if (typeof window === "undefined") return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setIsSheet(mobile);
    if (mobile || !triggerRef.current) {
      setCoords(null);
      return;
    }
    const rect = triggerRef.current.getBoundingClientRect();
    const popWidth = popRef.current?.offsetWidth || 372;
    const popHeight = popRef.current?.offsetHeight || 356;

    if (placement === "sidebar") {
      const left = Math.max(
        13,
        Math.min(window.innerWidth - popWidth - 13, rect.left),
      );
      const aboveTop = rect.top - popHeight - 10;
      const top =
        aboveTop >= 13
          ? aboveTop
          : Math.min(window.innerHeight - popHeight - 13, rect.bottom + 10);
      setCoords({ left, top: Math.max(13, top) });
      return;
    }

    const left = Math.max(
      13,
      Math.min(window.innerWidth - popWidth - 13, rect.right - popWidth),
    );
    const belowTop = rect.bottom + 10;
    const top =
      belowTop + popHeight <= window.innerHeight - 13
        ? belowTop
        : Math.max(13, rect.top - popHeight - 10);
    setCoords({ left, top });
  }, [placement]);

  const closePopover = useCallback((returnFocus = false) => {
    setOpen(false);
    setView("hour");
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => updatePosition());
    const onResize = () => updatePosition();
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePopover(true);
      }
    };
    const onPointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target as Node | null;
      if (
        target &&
        !popRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        closePopover(false);
      }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onResize, true);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onResize, true);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, view, updatePosition, closePopover]);

  const minutesFromPointer = useCallback(
    (clientX: number) => {
      const el = skyRef.current;
      if (!el) return clock.minutes;
      const rect = el.getBoundingClientRect();
      if (!rect.width) return clock.minutes;
      const clamped = Math.min(
        1439,
        Math.max(0, ((clientX - rect.left) / rect.width) * 1440),
      );
      return Math.min(1435, Math.round(clamped / 5) * 5);
    },
    [clock.minutes],
  );

  const onSkyPointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      dragIdRef.current = event.pointerId;
      const next = minutesFromPointer(event.clientX);
      setSgdClockMinutes(next, { dir: next >= clock.minutes ? 1 : -1 });
    },
    [clock.minutes, minutesFromPointer],
  );

  const onSkyPointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (dragIdRef.current !== event.pointerId) return;
      const next = minutesFromPointer(event.clientX);
      if (next !== clock.minutes) {
        setSgdClockMinutes(next, { dir: next >= clock.minutes ? 1 : -1 });
      }
    },
    [clock.minutes, minutesFromPointer],
  );

  const onSkyPointerUp = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (dragIdRef.current === event.pointerId) {
      dragIdRef.current = null;
    }
  }, []);

  const onSkyKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const step = event.shiftKey ? 60 : 15;
      let delta = 0;
      switch (event.key) {
        case "ArrowRight":
        case "ArrowUp":
          delta = step;
          break;
        case "ArrowLeft":
        case "ArrowDown":
          delta = -step;
          break;
        case "PageUp":
          delta = 60;
          break;
        case "PageDown":
          delta = -60;
          break;
        case "Home":
          event.preventDefault();
          setSgdClockMinutes(0, { dir: -1 });
          return;
        case "End":
          event.preventDefault();
          setSgdClockMinutes(1439, { dir: 1 });
          return;
        default:
          return;
      }
      event.preventDefault();
      setSgdClockMinutes(clock.minutes + delta, { dir: delta > 0 ? 1 : -1 });
    },
    [clock.minutes],
  );

  const bodyPos = skyBodyPosition(clock.minutes);
  const gradId = `sgd-sky-g-${uid}`;
  const clipId = `sgd-sky-c-${uid}`;
  const dialogId = `sgd-clock-pop-${uid}`;

  const noteText = clock.manual
    ? english
      ? "Custom time saved in this browser."
      : "Hora elegida; guardada en este navegador."
    : english
      ? `Follows ${activeZoneLabel} (${activeOffsetLabel}).`
      : `Sigue ${activeZoneLabel} (${activeOffsetLabel}).`;

  const popoverNode =
    open && typeof document !== "undefined"
      ? createPortal(
          <>
            {isSheet ? (
              <div
                className="sgd-clock-backdrop"
                onClick={() => closePopover(false)}
              />
            ) : null}
            <div
              ref={popRef}
              id={dialogId}
              role="dialog"
              aria-modal={isSheet}
              aria-label={titleText}
              className={cn("sgd-clock-pop", isSheet && "is-sheet")}
              style={
                !isSheet && coords
                  ? { left: `${coords.left}px`, top: `${coords.top}px` }
                  : undefined
              }
            >
              <div className="sgd-clock-grip" aria-hidden="true" />

              {view === "hour" ? (
                <div>
                  <div className="sgd-clock-head">
                    <div>
                      <p className="sgd-clock-kicker">{titleText}</p>
                      <p className="sgd-clock-read">
                        <span>{timeText}</span>
                        <span className="sgd-clock-read-ph">{phaseText}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      className="sgd-clock-icon-btn"
                      aria-label={english ? "Close" : "Cerrar"}
                      onClick={() => closePopover(true)}
                    >
                      <Cross2Icon className="icon" aria-hidden="true" />
                    </button>
                  </div>

                  <div
                    ref={skyRef}
                    className="sgd-clock-sky"
                    role="slider"
                    tabIndex={0}
                    aria-label={titleText}
                    aria-valuemin={0}
                    aria-valuemax={1439}
                    aria-valuenow={Math.round(clock.minutes)}
                    aria-valuetext={`${timeText}, ${phaseText}`}
                    onPointerDown={onSkyPointerDown}
                    onPointerMove={onSkyPointerMove}
                    onPointerUp={onSkyPointerUp}
                    onPointerCancel={onSkyPointerUp}
                    onKeyDown={onSkyKeyDown}
                  >
                    <svg
                      viewBox="0 0 320 112"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <defs>
                        <linearGradient
                          id={gradId}
                          x1="0"
                          x2="1"
                          y1="0"
                          y2="0"
                        >
                          {SKY_STOPS.map(([offset, color]) => (
                            <stop
                              key={offset}
                              offset={offset}
                              stopColor={color}
                            />
                          ))}
                        </linearGradient>
                        <clipPath id={clipId}>
                          <rect width="320" height="70" />
                        </clipPath>
                      </defs>
                      <rect
                        className="sgd-clock-band"
                        width="320"
                        height="70"
                        rx="14"
                        fill={`url(#${gradId})`}
                      />
                      <g
                        clipPath={`url(#${clipId})`}
                        fill="none"
                        strokeWidth="1.5"
                        strokeDasharray="2 5"
                        strokeLinecap="round"
                      >
                        <path className="sgd-clock-path-moon" d={MOON_PATH} />
                        <path className="sgd-clock-path-sun" d={SUN_PATH} />
                      </g>
                      <path
                        d="M0 70H320"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        opacity=".45"
                      />
                    </svg>
                    <span className="sgd-clock-ticks" aria-hidden="true">
                      {TICKS.map((tick, index) => (
                        <span key={tick} className={`tk-${index}`}>
                          {tick}
                        </span>
                      ))}
                    </span>
                    <span
                      className={cn(
                        "sgd-clock-thumb",
                        !bodyPos.sun && "is-moon",
                      )}
                      style={{
                        left: `${bodyPos.x}%`,
                        top: `${bodyPos.y}%`,
                      }}
                      aria-hidden="true"
                    >
                      {bodyPos.sun ? <SkySun /> : <SkyMoon />}
                    </span>
                  </div>

                  <div
                    className="sgd-clock-phases"
                    role="group"
                    aria-label={
                      english ? "Go to a time of day" : "Ir a una fase"
                    }
                  >
                    {PHASE_PRESETS.map((preset) => (
                      <button
                        key={preset.phase}
                        type="button"
                        className="sgd-clock-chip"
                        aria-pressed={clock.phase === preset.phase}
                        onClick={() => setSgdClockMinutes(preset.minutes)}
                      >
                        {english ? preset.labelEn : preset.labelEs}
                      </button>
                    ))}
                  </div>

                  <div className="sgd-clock-foot">
                    <p className="sgd-clock-note" aria-live="polite">
                      {noteText}
                    </p>
                    {clock.manual ? (
                      <button
                        type="button"
                        className="sgd-clock-reset"
                        onClick={() => resetSgdClockToRealTime()}
                      >
                        <CounterClockwiseClockIcon
                          className="icon"
                          aria-hidden="true"
                        />
                        <span>{english ? "Real time" : "Hora real"}</span>
                      </button>
                    ) : null}
                  </div>

                  {showTimeZone ? (
                    <div className="sgd-clock-links">
                      <button
                        type="button"
                        className="sgd-clock-row"
                        onClick={() => setView("zone")}
                      >
                        <span className="sgd-clock-row-lead">
                          <GlobeIcon className="icon" aria-hidden="true" />
                          <span>{english ? "Time zone" : "Zona horaria"}</span>
                        </span>
                        <span className="sgd-clock-row-trail">
                          <span>{activeOffsetLabel}</span>
                          <ChevronRightIcon
                            className="icon"
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </div>
                  ) : null}
                </div>
              ) : (
                <div>
                  <div className="sgd-clock-head sgd-clock-subhead">
                    <button
                      type="button"
                      className="sgd-clock-icon-btn"
                      aria-label={english ? "Back" : "Volver"}
                      onClick={() => setView("hour")}
                    >
                      <ArrowLeftIcon className="icon" aria-hidden="true" />
                    </button>
                    <div className="sgd-clock-subhead-copy">
                      <p className="sgd-clock-kicker">
                        {english ? "Time zone" : "Zona horaria"}
                      </p>
                      <p className="sgd-clock-read sgd-clock-read-sub">
                        <span>{timeText}</span>
                        <span className="sgd-clock-read-ph">{phaseText}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      className="sgd-clock-icon-btn"
                      aria-label={english ? "Close" : "Cerrar"}
                      onClick={() => closePopover(true)}
                    >
                      <Cross2Icon className="icon" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="sgd-clock-zone-list" role="listbox">
                    {browserTz &&
                    !SGD_TIMEZONE_PRESETS.some(
                      (item) => item.timeZone === browserTz,
                    ) ? (
                      <button
                        type="button"
                        role="option"
                        aria-selected={clock.timeZone === browserTz}
                        className={cn(
                          "sgd-clock-zone-item",
                          clock.timeZone === browserTz && "is-active",
                        )}
                        onClick={() => {
                          setSgdClockTimeZone("local", browserTz);
                          setView("hour");
                        }}
                      >
                        <span>
                          {english
                            ? `Browser (${browserTz})`
                            : `Mi zona (${browserTz})`}
                        </span>
                        <span className="sgd-clock-zone-meta">
                          {formatUtcOffset(
                            getTimeZoneOffsetMinutes(nowDate, browserTz),
                          )}
                        </span>
                      </button>
                    ) : null}

                    {SGD_TIMEZONE_PRESETS.map((zone) => {
                      const active =
                        clock.zoneId === zone.id ||
                        clock.timeZone === zone.timeZone;
                      const offset = formatUtcOffset(
                        getTimeZoneOffsetMinutes(nowDate, zone.timeZone),
                      );
                      return (
                        <button
                          key={zone.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          className={cn(
                            "sgd-clock-zone-item",
                            active && "is-active",
                          )}
                          onClick={() => {
                            setSgdClockTimeZone(zone.id, zone.timeZone);
                            setView("hour");
                          }}
                        >
                          <span className="inline-flex items-center gap-0.5">
                            {active ? (
                              <CheckIcon className="icon" aria-hidden="true" />
                            ) : null}
                            <span>{english ? zone.labelEn : zone.labelEs}</span>
                          </span>
                          <span className="sgd-clock-zone-meta">{offset}</span>
                        </button>
                      );
                    })}

                    {clock.timeZone !== SITE_TIME_ZONE ? (
                      <button
                        type="button"
                        className="sgd-clock-row"
                        onClick={() => {
                          setSgdClockTimeZone(
                            DEFAULT_SITE_TIMEZONE_ID,
                            SITE_TIME_ZONE,
                          );
                          setView("hour");
                        }}
                      >
                        <span className="sgd-clock-row-lead">
                          <CounterClockwiseClockIcon
                            className="icon"
                            aria-hidden="true"
                          />
                          <span>
                            {english
                              ? "Reset to Colombia (UTC-5)"
                              : "Volver a Colombia (UTC-5)"}
                          </span>
                        </span>
                      </button>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          </>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={cn("sgd-clock-trigger", compact && "is-compact", className)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        aria-label={
          clock.mounted
            ? english
              ? `Site time: ${timeText}, ${phaseText}. Change appearance`
              : `Hora del sitio: ${timeText}, ${phaseText}. Cambiar apariencia`
            : titleText
        }
        onClick={() => setOpen((prev) => !prev)}
      >
        <ClockDial minutes={clock.minutes} />
        <span className="sgd-clock-txt" aria-hidden="true">
          <span className="sgd-clock-time">{timeText}</span>
          <span className="sgd-clock-ph">{phaseText}</span>
        </span>
      </button>
      {children?.({
        time: timeText,
        label: english ? "Time and appearance" : "Hora y apariencia",
        open: () => setOpen(true),
      })}
      {popoverNode}
    </>
  );
}
