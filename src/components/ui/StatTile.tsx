import { ArrowDownRight, ArrowUpRight, Info } from "lucide-react";
import { Sparkline } from "./Sparkline";
import { cx } from "./primitives";
import { delta, money, num } from "../../lib/format";
import { growthOf, KPI_LOWER_IS_BETTER, type Kpi } from "../../data/store";

function formatValue(kpi: Kpi): string {
  switch (kpi.format) {
    case "money":
      return money(kpi.value);
    case "moneyCents":
      return money(kpi.value, true);
    case "pct":
      return `${kpi.value.toFixed(1)}%`;
    default:
      return num(Math.round(kpi.value));
  }
}

export function StatTile({ kpi }: { kpi: Kpi }) {
  const g = growthOf(kpi.value, kpi.prevValue);
  const lowerIsBetter = KPI_LOWER_IS_BETTER.has(kpi.key);
  const positive = lowerIsBetter ? g < 0 : g > 0;
  const flat = Math.abs(g) < 0.05;
  const tone = flat ? "muted" : positive ? "good" : "critical";

  return (
    <div className="card group relative flex flex-col gap-3 p-5">
      <div className="flex items-center gap-1.5">
        <span className="text-[13px] font-medium text-ink-2">{kpi.label}</span>
        <span
          className="text-muted opacity-0 transition-opacity group-hover:opacity-100"
          title={kpi.hint}
        >
          <Info size={13} strokeWidth={2} />
        </span>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="stat-value text-[26px] font-semibold leading-none tracking-tight text-ink">
            {formatValue(kpi)}
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <span
              className={cx(
                "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[12px] font-semibold tabular-nums",
                tone === "good" && "bg-good/10 text-good",
                tone === "critical" && "bg-critical/10 text-critical",
                tone === "muted" && "bg-surface-2 text-muted",
              )}
            >
              {!flat &&
                (positive ? (
                  <ArrowUpRight size={13} strokeWidth={2.5} />
                ) : (
                  <ArrowDownRight size={13} strokeWidth={2.5} />
                ))}
              {delta(g)}
            </span>
            <span className="text-[12px] text-muted">vs. prev.</span>
          </div>
        </div>
        <Sparkline
          data={kpi.spark}
          tone={tone === "critical" ? "critical" : tone === "muted" ? "muted" : "brand"}
        />
      </div>
    </div>
  );
}
