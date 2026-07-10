import { useId } from "react";

/**
 * A compact trend sparkline (SVG). Single-series, so no legend — the KPI label
 * names it. 2px line, soft area wash, 3px end marker with a surface ring.
 */
export function Sparkline({
  data,
  width = 132,
  height = 40,
  tone = "brand",
  strokeWidth = 2,
}: {
  data: number[];
  width?: number;
  height?: number;
  tone?: "brand" | "good" | "critical" | "muted";
  strokeWidth?: number;
}) {
  const id = useId();
  if (data.length < 2) return <svg width={width} height={height} />;

  const color =
    tone === "good"
      ? "rgb(var(--good))"
      : tone === "critical"
        ? "rgb(var(--critical))"
        : tone === "muted"
          ? "rgb(var(--muted))"
          : "rgb(var(--brand))";

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pad = strokeWidth + 1;
  const w = width - pad * 2;
  const h = height - pad * 2;

  const points = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * w;
    const y = pad + (1 - (v - min) / range) * h;
    return [x, y] as const;
  });

  const line = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
  const area =
    line +
    ` L${points[points.length - 1][0].toFixed(1)},${height - pad} ` +
    `L${points[0][0].toFixed(1)},${height - pad} Z`;
  const last = points[points.length - 1];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden
      className="overflow-visible"
    >
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#spark-${id})`} />
      <path
        d={line}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={last[0]}
        cy={last[1]}
        r={strokeWidth + 1}
        fill={color}
        stroke="rgb(var(--surface))"
        strokeWidth="2"
      />
    </svg>
  );
}
