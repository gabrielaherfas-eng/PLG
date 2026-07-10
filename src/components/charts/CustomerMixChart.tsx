import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useChartTokens } from "../../context/ThemeContext";
import { num } from "../../lib/format";
import type { DayPoint } from "../../data/store";
import { TooltipShell } from "./ChartTooltip";

/**
 * New vs. returning customers over time — stacked areas. Two series → legend
 * rendered by the caller. 2px surface gap between stacked fills.
 */
export function CustomerMixChart({
  data,
  height = 280,
}: {
  data: DayPoint[];
  height?: number;
}) {
  const t = useChartTokens();
  const tickStep = Math.ceil(data.length / 8);
  const rows = data.map((d) => ({
    label: d.label,
    returning: d.returningCustomers,
    fresh: d.newCustomers,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: 4 }}>
        <defs>
          <linearGradient id="retFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.viz[0]} stopOpacity={0.28} />
            <stop offset="100%" stopColor={t.viz[0]} stopOpacity={0.04} />
          </linearGradient>
          <linearGradient id="newFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.viz[1]} stopOpacity={0.3} />
            <stop offset="100%" stopColor={t.viz[1]} stopOpacity={0.04} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke={t.line} />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          interval={tickStep - 1}
          tick={{ fill: t.muted, fontSize: 11 }}
          minTickGap={16}
          dy={8}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={36}
          tick={{ fill: t.muted, fontSize: 11 }}
          tickFormatter={(v) => num(Number(v))}
        />
        <Tooltip
          cursor={{ stroke: t.lineStrong, strokeWidth: 1, strokeDasharray: "4 4" }}
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const get = (k: string) =>
              Number(payload.find((p) => p.dataKey === k)?.value ?? 0);
            return (
              <TooltipShell
                title={label}
                rows={[
                  { label: "Returning", value: num(get("returning")), color: t.viz[0] },
                  { label: "New", value: num(get("fresh")), color: t.viz[1] },
                ]}
              />
            );
          }}
        />
        <Area
          type="monotone"
          dataKey="returning"
          stackId="c"
          stroke={t.viz[0]}
          strokeWidth={2}
          fill="url(#retFill)"
          activeDot={{ r: 4, strokeWidth: 2, stroke: t.surface }}
        />
        <Area
          type="monotone"
          dataKey="fresh"
          stackId="c"
          stroke={t.viz[1]}
          strokeWidth={2}
          fill="url(#newFill)"
          activeDot={{ r: 4, strokeWidth: 2, stroke: t.surface }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
