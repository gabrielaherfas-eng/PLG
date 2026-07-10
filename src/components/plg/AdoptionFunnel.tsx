import { TrendingDown } from "lucide-react";
import { adoptionFunnel } from "../../data/store";

/**
 * Product-qualified progression funnel. Magnitude is carried by bar WIDTH, so
 * the fill stays a single brand hue (theme-safe); each stage is direct-labeled
 * and drop-off between stages is annotated.
 */
export function AdoptionFunnel() {
  return (
    <ul className="space-y-2.5">
      {adoptionFunnel.map((s, i) => {
        const prev = i === 0 ? s.value : adoptionFunnel[i - 1].value;
        const drop = prev - s.value;
        const opacity = 1 - i * 0.13;
        return (
          <li key={s.stage}>
            <div className="mb-1 flex items-center justify-between text-[12px]">
              <span className="font-medium text-ink-2">{s.stage}</span>
              <div className="flex items-center gap-2">
                {i > 0 && drop > 0 && (
                  <span className="inline-flex items-center gap-0.5 text-[11px] text-muted">
                    <TrendingDown size={11} />−{drop}%
                  </span>
                )}
                <span className="stat-value font-semibold text-ink tabular-nums">
                  {s.value}%
                </span>
              </div>
            </div>
            <div className="h-7 w-full overflow-hidden rounded-lg bg-surface-2">
              <div
                className="flex h-full items-center rounded-lg bg-gradient-to-r from-brand to-brand-ink transition-[width] duration-700 ease-out"
                style={{ width: `${s.value}%`, opacity }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
