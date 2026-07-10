import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useChartTokens } from "../../context/ThemeContext";
import { money, moneyCompact } from "../../lib/format";
import { salesByHour } from "../../data/store";
import { TooltipShell } from "./ChartTooltip";

/**
 * Sales by hour of day. Single series (magnitude) → sequential emphasis: the
 * peak hour is highlighted in brand, the rest recede to a muted step. 4px
 * rounded bar tops, 2px surface gap between bars.
 */
export function HourlyBarChart({ height = 220 }: { height?: number }) {
  const t = useChartTokens();
  const peak = Math.max(...salesByHour.map((d) => d.sales));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={salesByHour}
        margin={{ top: 8, right: 4, bottom: 0, left: 4 }}
        barCategoryGap={2}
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
          width={44}
          tick={{ fill: t.muted, fontSize: 11 }}
          tickFormatter={(v) => moneyCompact(Number(v))}
        />
        <Tooltip
          cursor={{ fill: t.line, opacity: 0.4 }}
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            return (
              <TooltipShell
                title={`${label} · hour`}
                rows={[
                  {
                    label: "Sales",
                    value: money(Number(payload[0].value)),
                    color: t.viz[0],
                  },
                ]}
              />
            );
          }}
        />
        <Bar dataKey="sales" radius={[4, 4, 0, 0]} maxBarSize={26}>
          {salesByHour.map((d) => (
            <Cell
              key={d.hour}
              fill={d.sales === peak ? t.viz[0] : t.lineStrong}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
