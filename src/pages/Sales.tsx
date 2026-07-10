import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { PageHeader } from "../components/layout/PageHeader";
import { Segmented } from "../components/ui/Segmented";
import { StatTile } from "../components/ui/StatTile";
import { Badge, Button, Card, CardHeader } from "../components/ui/primitives";
import { RevenueTrendChart } from "../components/charts/RevenueTrendChart";
import { HourlyBarChart } from "../components/charts/HourlyBarChart";
import { BarList } from "../components/charts/BarList";
import { money, num, delta } from "../lib/format";
import {
  categories,
  kpisFor,
  locations,
  RANGE_LABEL,
  seriesFor,
  type RangeKey,
} from "../data/store";

const rangeOptions = [
  { value: "7d" as const, label: "7D" },
  { value: "30d" as const, label: "30D" },
  { value: "90d" as const, label: "90D" },
];

function GrowthChip({ v }: { v: number }) {
  const up = v >= 0;
  return (
    <span
      className={`stat-value text-[11px] font-semibold tabular-nums ${
        up ? "text-good" : "text-critical"
      }`}
    >
      {delta(v)}
    </span>
  );
}

export function Sales() {
  const [range, setRange] = useState<RangeKey>("30d");
  const kpis = useMemo(() => kpisFor(range), [range]);
  const series = useMemo(() => seriesFor(range), [range]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Sales analytics"
        subtitle={`${RANGE_LABEL[range]} · across all locations`}
        actions={
          <>
            <Segmented
              options={rangeOptions}
              value={range}
              onChange={setRange}
              ariaLabel="Date range"
            />
            <Button variant="secondary">
              <Download size={16} />
              Export CSV
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <StatTile key={k.key} kpi={k} />
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader
          title="Revenue trend"
          subtitle="Gross vs. net sales"
          action={
            <div className="flex items-center gap-3 text-[12px] text-ink-2">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-viz-1" /> Gross
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[3px] border-2 border-dashed border-viz-2" />
                Net
              </span>
            </div>
          }
        />
        <div className="px-2 pb-3 pt-4">
          <RevenueTrendChart data={series} height={320} />
        </div>
      </Card>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Sales by hour" subtitle="When your customers buy" />
          <div className="px-2 pb-3 pt-4">
            <HourlyBarChart height={260} />
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Revenue by category"
            subtitle="Where sales come from"
          />
          <div className="p-5 pt-4">
            <BarList
              rows={categories.map((c, i) => ({
                name: c.name,
                value: c.revenue,
                vizSlot: i + 1,
                label: money(c.revenue),
                meta: <GrowthChip v={c.growth} />,
              }))}
            />
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader
          title="Locations"
          subtitle="Performance by store"
          action={<Badge tone="brand">{locations.length} active</Badge>}
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-[13px]">
            <thead>
              <tr className="border-b border-line text-left text-[12px] text-muted">
                <th className="px-5 py-2.5 font-medium">Location</th>
                <th className="px-5 py-2.5 text-right font-medium">Revenue</th>
                <th className="px-5 py-2.5 text-right font-medium">Orders</th>
                <th className="px-5 py-2.5 text-right font-medium">Growth</th>
                <th className="px-5 py-2.5 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {locations.map((l) => (
                <tr key={l.name} className="transition-colors hover:bg-surface-2">
                  <td className="px-5 py-3 font-medium text-ink">{l.name}</td>
                  <td className="stat-value px-5 py-3 text-right tabular-nums text-ink-2">
                    {money(l.revenue)}
                  </td>
                  <td className="stat-value px-5 py-3 text-right tabular-nums text-ink-2">
                    {num(l.orders)}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <GrowthChip v={l.growth} />
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Badge tone={l.status === "New" ? "brand" : "good"}>
                      {l.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
