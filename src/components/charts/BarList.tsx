import type { ReactNode } from "react";
import { cx } from "../ui/primitives";

export interface BarListRow {
  name: string;
  value: number;
  label: ReactNode; // formatted primary value
  meta?: ReactNode; // e.g. growth chip
  vizSlot?: number; // 1-based; omit for uniform brand
}

/**
 * Ranked horizontal bars. Magnitude via width; when vizSlot is set each row
 * keeps a fixed categorical hue (identity), otherwise a uniform brand fill.
 * Names and values are text (ink tokens), so identity never rests on color.
 */
export function BarList({
  rows,
  max,
}: {
  rows: BarListRow[];
  max?: number;
}) {
  const top = max ?? Math.max(...rows.map((r) => r.value), 1);
  return (
    <ul className="space-y-3">
      {rows.map((r) => {
        const pct = (r.value / top) * 100;
        const bg = r.vizSlot
          ? `rgb(var(--viz-${r.vizSlot}))`
          : "rgb(var(--brand))";
        return (
          <li key={r.name}>
            <div className="mb-1.5 flex items-center justify-between gap-3 text-[13px]">
              <span className="truncate font-medium text-ink">{r.name}</span>
              <div className="flex shrink-0 items-center gap-2">
                {r.meta}
                <span className="stat-value font-semibold text-ink tabular-nums">
                  {r.label}
                </span>
              </div>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
              <div
                className={cx(
                  "h-full rounded-full transition-[width] duration-700 ease-out",
                )}
                style={{ width: `${Math.max(pct, 2)}%`, background: bg }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
