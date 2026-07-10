import { useId } from "react";

/**
 * Activation score — a single headline number, so an arc gauge (not a chart).
 * Sequential brand ramp along the arc; the value is the hero figure.
 */
export function ActivationGauge({
  value,
  size = 160,
}: {
  value: number; // 0–100
  size?: number;
}) {
  const id = useId();
  const stroke = 12;
  const r = (size - stroke) / 2;
  const cx = size / 2;
  const cy = size / 2;
  // 270° arc, gap at the bottom.
  const startAngle = 135;
  const sweep = 270;
  const circ = 2 * Math.PI * r;
  const arcLen = (sweep / 360) * circ;
  const progress = Math.max(0, Math.min(100, value)) / 100;

  return (
    <div
      className="relative"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Activation score ${value} out of 100`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: `rotate(${startAngle}deg)` }}
      >
        <defs>
          <linearGradient id={`gauge-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgb(var(--brand))" />
            <stop offset="100%" stopColor="rgb(var(--viz-2))" />
          </linearGradient>
        </defs>
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgb(var(--surface-2))"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${arcLen} ${circ}`}
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={`url(#gauge-${id})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${arcLen * progress} ${circ}`}
          className="transition-[stroke-dasharray] duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="stat-value text-[36px] font-semibold leading-none tracking-tight text-ink">
          {value}
        </span>
        <span className="mt-1 text-[12px] font-medium text-muted">
          Activation
        </span>
      </div>
    </div>
  );
}
