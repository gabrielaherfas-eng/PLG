import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useChartTokens } from "../../context/ThemeContext";
import { money, moneyCompact } from "../../lib/format";
import { revenueRetention } from "../../data/store";
import { TooltipShell } from "./ChartTooltip";

/**
 * Revenue movement — new + expansion (above baseline) vs. churned (below).
 * Categorical identity with a zero reference line. Three series → legend is
 * rendered by the caller. 2px surface gap between stacked segments.
 */
export function RevenueMovementChart({ height = 260 }: { height?: number }) {
  const t = useChartTokens();
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={revenueRetention}
        margin={{ top: 8, right: 4, bottom: 0, left: 4 }}
        barCategoryGap={3}
        stackOffset="sign"
      >
        <CartesianGrid vertical={false} stroke={t.line} />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tick={{ fill: t.muted, fontSize: 11 }}
          interval={1}
          dy={6}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={48}
          tick={{ fill: t.muted, fontSize: 11 }}
          tickFormatter={(v) => moneyCompact(Number(v))}
        />
        <ReferenceLine y={0} stroke={t.lineStrong} />
        <Tooltip
          cursor={{ fill: t.line, opacity: 0.4 }}
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const get = (k: string) =>
              Number(payload.find((p) => p.dataKey === k)?.value ?? 0);
            return (
              <TooltipShell
                title={label}
                rows={[
                  { label: "New", value: money(get("new")), color: t.viz[0] },
                  { label: "Expansion", value: money(get("expansion")), color: t.viz[1] },
                  { label: "Churned", value: money(get("churned")), color: t.critical },
                ]}
              />
            );
          }}
        />
        <Bar dataKey="new" stackId="a" fill={t.viz[0]} radius={[0, 0, 0, 0]} />
        <Bar dataKey="expansion" stackId="a" fill={t.viz[1]} radius={[3, 3, 0, 0]} />
        <Bar dataKey="churned" stackId="a" fill={t.critical} radius={[0, 0, 3, 3]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
