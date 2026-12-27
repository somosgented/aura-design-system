import { useId } from "react";

function dialPos(minutes: number) {
  const t = ((minutes % 1440) + 1440) % 1440;
  const cy = 15.408333;
  const radius = 8.408333;
  const horizonAngle = 0.983618;
  let angle: number;
  if (t >= 360 && t <= 1080) {
    angle = ((t - 720) / 360) * horizonAngle;
  } else if (t > 1080) {
    angle = horizonAngle + ((t - 1080) / 360) * (Math.PI - horizonAngle);
  } else {
    angle = -Math.PI + (t / 360) * (Math.PI - horizonAngle);
  }
  return {
    x: 12 + radius * Math.sin(angle),
    y: cy - radius * Math.cos(angle),
  };
}

function getBodyTransform(minutes: number): string | null {
  const point = dialPos(minutes);
  const clear = 15.125 - (point.y + 2.5 + 0.875) >= 0.995;
  if (!clear) return null;
  return `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`;
}

export function ClockDial({
  minutes = 840,
  size = 20,
  strokeWidth = 1.75,
  className = "sgd-clock-dial",
}: {
  minutes?: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const maskId = `sgd-cd-${uid}`;
  const sunAt = getBodyTransform(minutes);
  const moonAt = getBodyTransform(minutes + 720);

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="24"
          height="24"
        >
          <rect className="cd-keep" width="24" height="24" />
          {sunAt ? (
            <circle className="cd-hole-sun" r="4.4" transform={sunAt} />
          ) : null}
          {moonAt ? (
            <circle className="cd-hole-moon" r="4.4" transform={moonAt} />
          ) : null}
        </mask>
      </defs>
      <path
        className="cd-arc"
        d="M4 16a8 8 0 0 1 16 0"
        mask={`url(#${maskId})`}
      />
      <path d="M2 16h20" />
      <path d="M7 20h10" />
      {sunAt ? (
        <g className="cd-sun" transform={sunAt}>
          <circle r="2.5" />
        </g>
      ) : null}
      {moonAt ? (
        <g className="cd-moon" transform={moonAt}>
          <path d="M-.5-2.17a1.67 1.67 0 0 0 2.67 2.67 2.5 2.5 0 1 1-2.67-2.67Z" />
        </g>
      ) : null}
    </svg>
  );
}

export function SkySun() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 4L12 1M17.66 6.34L19.78 4.22M20 12L23 12M17.66 17.66L19.78 19.78M12 20L12 23M6.34 17.66L4.22 19.78M4 12L1 12M6.34 6.34L4.22 4.22" />
    </svg>
  );
}

export function SkyMoon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}
