import { AlertTriangle } from "lucide-react";
import { Card, CardHeader, ProgressBar } from "../ui/primitives";
import { num } from "../../lib/format";
import { usageMeters } from "../../data/store";

export function PlanUsage({ compact = false }: { compact?: boolean }) {
  const meters = compact ? usageMeters.slice(0, 3) : usageMeters;

  return (
    <Card>
      <CardHeader
        title="Plan usage"
        subtitle="You're on the Growth plan"
      />
      <div className="space-y-4 p-5 pt-4">
        {meters.map((m) => {
          const pct = (m.used / m.limit) * 100;
          const near = pct >= 80;
          const tone = pct >= 95 ? "critical" : near ? "warning" : "brand";
          return (
            <div key={m.key}>
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-medium text-ink-2">
                  {m.label}
                </span>
                <span className="stat-value text-[13px] font-semibold text-ink tabular-nums">
                  {num(m.used)}
                  <span className="font-normal text-muted">
                    {" "}
                    / {num(m.limit)}
                  </span>
                </span>
              </div>
              <ProgressBar value={pct} tone={tone} />
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[11px] text-muted">{m.hint}</span>
                {near && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8a6100] dark:text-warning">
                    <AlertTriangle size={11} strokeWidth={2.5} />
                    {Math.round(pct)}% used
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
