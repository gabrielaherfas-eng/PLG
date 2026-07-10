import { useMemo } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useChartTokens } from "../../context/ThemeContext";
import { money, moneyCompact } from "../../lib/format";
import type { DayPoint } from "../../data/store";
import { TooltipShell } from "./ChartTooltip";

/**
 * Hero revenue chart — gross vs. net sales over time. Two series → legend is
 * rendered by the caller and both lines are direct-labeled via the tooltip.
 * Crosshair + tooltip is on by default (this is an interactive HTML chart).
 */
export function RevenueTrendChart({
  data,
  height = 300,
}: {
  data: DayPoint[];
  height?: number;
}) {
  const t = useChartTokens();
  const tickStep = Math.ceil(data.length / 8);

  const rows = useMemo(
    () =>
      data.map((d) => ({
        label: d.label,
        gross: d.gross,
        net: d.net,
      })),
    [data],
  );

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart
        data={rows}
        margin={{ top: 8, right: 8, bottom: 0, left: 4 }}
      >
        <defs>
          <linearGradient id="grossFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.viz[0]} stopOpacity={0.22} />
            <stop offset="100%" stopColor={t.viz[0]} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          vertical={false}
          stroke={t.line}
          strokeDasharray="0"
        />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          interval={tickStep - 1}
          tick={{ fill: t.muted, fontSize: 11 }}
          dy={8}
          minTickGap={16}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={44}
          tick={{ fill: t.muted, fontSize: 11 }}
          tickFormatter={(v) => moneyCompact(Number(v))}
        />
        <Tooltip
          cursor={{ stroke: t.lineStrong, strokeWidth: 1, strokeDasharray: "4 4" }}
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const gross = payload.find((p) => p.dataKey === "gross")?.value;
            const net = payload.find((p) => p.dataKey === "net")?.value;
            return (
              <TooltipShell
                title={label}
                rows={[
                  { label: "Gross", value: money(Number(gross)), color: t.viz[0] },
                  { label: "Net", value: money(Number(net)), color: t.viz[1] },
                ]}
              />
            );
          }}
        />
        <Area
          type="monotone"
          dataKey="gross"
          stroke={t.viz[0]}
          strokeWidth={2}
          fill="url(#grossFill)"
          dot={false}
          activeDot={{ r: 4, strokeWidth: 2, stroke: t.surface }}
        />
        <Line
          type="monotone"
          dataKey="net"
          stroke={t.viz[1]}
          strokeWidth={2}
          strokeDasharray="5 4"
          dot={false}
          activeDot={{ r: 4, strokeWidth: 2, stroke: t.surface }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
