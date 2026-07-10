import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Download, Receipt } from "lucide-react";
import { PageHeader } from "../components/layout/PageHeader";
import { Segmented } from "../components/ui/Segmented";
import { StatTile } from "../components/ui/StatTile";
import { Button, Card, CardHeader, Badge } from "../components/ui/primitives";
import { RevenueTrendChart } from "../components/charts/RevenueTrendChart";
import { PaymentDonut } from "../components/charts/PaymentDonut";
import { HourlyBarChart } from "../components/charts/HourlyBarChart";
import { BarList } from "../components/charts/BarList";
import { OnboardingChecklist } from "../components/plg/OnboardingChecklist";
import { ActivationGauge } from "../components/plg/ActivationGauge";
import { UpgradeCard } from "../components/plg/UpgradeCard";
import { FeatureNudges } from "../components/plg/FeatureNudges";
import { PlanUsage } from "../components/plg/PlanUsage";
import {
  activation,
  kpisFor,
  products,
  RANGE_LABEL,
  seriesFor,
  transactions,
  type RangeKey,
} from "../data/store";
import { money } from "../lib/format";

const rangeOptions = [
  { value: "7d" as const, label: "7D" },
  { value: "30d" as const, label: "30D" },
  { value: "90d" as const, label: "90D" },
];

function LegendDot({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] text-ink-2">
      <span
        className="inline-block h-2.5 w-2.5 rounded-[3px]"
        style={{
          background: dashed ? "transparent" : color,
          border: dashed ? `2px dashed ${color}` : undefined,
        }}
      />
      {label}
    </span>
  );
}

export function Overview() {
  const [range, setRange] = useState<RangeKey>("30d");
  const kpis = useMemo(() => kpisFor(range), [range]);
  const series = useMemo(() => seriesFor(range), [range]);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={`${greeting}, Rowan & Thyme`}
        subtitle={
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} className="text-muted" />
            {RANGE_LABEL[range]} · updated moments ago
          </span>
        }
        actions={
          <>
            <Segmented
              options={rangeOptions}
              value={range}
              onChange={setRange}
              ariaLabel="Date range"
            />
            <Button variant="secondary" size="md">
              <Download size={16} />
              Export
            </Button>
          </>
        }
      />

      {/* KPI row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <StatTile key={k.key} kpi={k} />
        ))}
      </div>

      {/* Main grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Left column (2/3) */}
        <div className="space-y-6 xl:col-span-2">
          <Card>
            <CardHeader
              title="Revenue"
              subtitle="Gross vs. net sales over time"
              action={
                <div className="flex items-center gap-3">
                  <LegendDot color="rgb(var(--viz-1))" label="Gross" />
                  <LegendDot color="rgb(var(--viz-2))" label="Net" dashed />
                </div>
              }
            />
            <div className="px-2 pb-3 pt-4">
              <RevenueTrendChart data={series} />
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader
                title="Payment mix"
                subtitle="Share of sales by method"
              />
              <div className="p-5 pt-4">
                <PaymentDonut />
              </div>
            </Card>

            <Card>
              <CardHeader
                title="Busiest hours"
                subtitle="Sales by hour of day"
                action={<Badge tone="brand">Peak 9am</Badge>}
              />
              <div className="px-2 pb-3 pt-4">
                <HourlyBarChart />
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader
                title="Top products"
                subtitle="By revenue this period"
                action={
                  <Link
                    to="/products"
                    className="text-[13px] font-medium text-brand-ink hover:underline"
                  >
                    View all
                  </Link>
                }
              />
              <div className="p-5 pt-4">
                <BarList
                  rows={[...products]
                    .sort((a, b) => b.revenue - a.revenue)
                    .slice(0, 5)
                    .map((p) => ({
                      name: p.name,
                      value: p.revenue,
                      label: money(p.revenue),
                    }))}
                />
              </div>
            </Card>

            <Card>
              <CardHeader
                title="Recent sales"
                subtitle="Latest transactions"
                action={
                  <Link
                    to="/transactions"
                    className="text-[13px] font-medium text-brand-ink hover:underline"
                  >
                    View all
                  </Link>
                }
              />
              <ul className="divide-y divide-line px-2 pb-2">
                {transactions.slice(0, 6).map((t) => (
                  <li
                    key={t.id}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-muted">
                      <Receipt size={15} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] font-medium text-ink">
                        {t.customer}
                      </div>
                      <div className="text-[12px] text-muted">
                        {t.method} · {t.items} items
                      </div>
                    </div>
                    <span className="stat-value shrink-0 text-[13px] font-semibold tabular-nums text-ink">
                      {money(t.amount, true)}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        {/* Right column (1/3) — PLG rail */}
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <div className="flex items-center gap-5 p-5">
              <ActivationGauge value={activation.score} size={128} />
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-ink">
                  You're activated
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  Up{" "}
                  <span className="font-semibold text-good">
                    +{activation.score - activation.prev} pts
                  </span>{" "}
                  this month. Ahead of 68% of merchants.
                </p>
                <Link
                  to="/growth"
                  className="mt-2 inline-flex items-center gap-1 text-[13px] font-medium text-brand-ink hover:underline"
                >
                  View growth <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </Card>

          <OnboardingChecklist />

          <div id="upgrade-anchor">
            <UpgradeCard />
          </div>

          <PlanUsage compact />
        </div>
      </div>

      {/* Feature discovery */}
      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-[16px] font-semibold tracking-tight text-ink">
              Grow faster with Aperture
            </h2>
            <p className="text-[13px] text-muted">
              Handpicked for your business — each takes minutes to set up.
            </p>
          </div>
        </div>
        <FeatureNudges />
      </div>
    </div>
  );
}
