import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useChartTokens } from "../../context/ThemeContext";
import { paymentMethods } from "../../data/store";
import { TooltipShell } from "./ChartTooltip";

/**
 * Payment-method share. Categorical (identity) → fixed viz-slot per method,
 * never cycled. Legend is rendered alongside with direct % labels so identity
 * is never carried by color alone. A 2px surface ring separates the arcs.
 */
export function PaymentDonut({ size = 176 }: { size?: number }) {
  const t = useChartTokens();
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const p = payload[0];
                const slot = (p.payload as { vizSlot: number }).vizSlot;
                return (
                  <TooltipShell
                    title={String(p.name)}
                    rows={[
                      {
                        label: "Share",
                        value: `${p.value}%`,
                        color: t.viz[slot - 1],
                      },
                    ]}
                  />
                );
              }}
            />
            <Pie
              data={paymentMethods}
              dataKey="value"
              nameKey="name"
              innerRadius="62%"
              outerRadius="100%"
              paddingAngle={2}
              stroke={t.surface}
              strokeWidth={2}
              startAngle={90}
              endAngle={-270}
            >
              {paymentMethods.map((m) => (
                <Cell key={m.name} fill={t.viz[m.vizSlot - 1]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] font-medium text-muted">Top method</span>
          <span className="text-[15px] font-semibold text-ink">Tap</span>
          <span className="stat-value text-[12px] text-ink-2">43%</span>
        </div>
      </div>

      <ul className="flex-1 space-y-2">
        {paymentMethods.map((m) => (
          <li key={m.name} className="flex items-center gap-2.5 text-[13px]">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-[3px]"
              style={{ background: t.viz[m.vizSlot - 1] }}
            />
            <span className="text-ink-2">{m.name}</span>
            <span className="stat-value ml-auto font-semibold text-ink tabular-nums">
              {m.value}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
