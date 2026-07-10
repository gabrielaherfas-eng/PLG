import type { ReactNode } from "react";

interface TooltipRow {
  label: string;
  value: ReactNode;
  color?: string;
}

/**
 * Shared, themed tooltip surface used by every Recharts chart. Recessive
 * chrome, a hairline ring, tabular values, and a color chip that carries the
 * series identity (text stays in ink tokens, never the series color).
 */
export function TooltipShell({
  title,
  rows,
}: {
  title: ReactNode;
  rows: TooltipRow[];
}) {
  return (
    <div className="min-w-[9rem] rounded-xl border border-line bg-elevated/95 px-3 py-2 shadow-pop backdrop-blur">
      <div className="mb-1.5 text-[12px] font-semibold text-ink">{title}</div>
      <div className="flex flex-col gap-1">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center gap-2 text-[12px]">
            {r.color && (
              <span
                className="h-2 w-2 shrink-0 rounded-[3px]"
                style={{ background: r.color }}
              />
            )}
            <span className="text-muted">{r.label}</span>
            <span className="ml-auto stat-value font-semibold text-ink-2">
              {r.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
