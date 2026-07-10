import { useMemo } from "react";
import { Crown, UserPlus } from "lucide-react";
import { PageHeader } from "../components/layout/PageHeader";
import { Avatar, Badge, Card, CardHeader } from "../components/ui/primitives";
import { CustomerMixChart } from "../components/charts/CustomerMixChart";
import { money, num } from "../lib/format";
import { hueIndex } from "../lib/format";
import { series30, topCustomers } from "../data/store";

function MiniStat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="card p-5">
      <div className="text-[13px] font-medium text-ink-2">{label}</div>
      <div className="stat-value mt-2 text-[24px] font-semibold tracking-tight text-ink">
        {value}
      </div>
      <div className="mt-1 text-[12px] text-muted">{sub}</div>
    </div>
  );
}

export function Customers() {
  const totals = useMemo(() => {
    const fresh = series30.reduce((a, d) => a + d.newCustomers, 0);
    const returning = series30.reduce((a, d) => a + d.returningCustomers, 0);
    const total = fresh + returning;
    return {
      fresh,
      returning,
      total,
      returnRate: (returning / total) * 100,
    };
  }, []);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Customers"
        subtitle="Who's buying and how often — last 30 days"
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MiniStat
          label="Total customers"
          value={num(totals.total)}
          sub="Across all locations"
        />
        <MiniStat
          label="New customers"
          value={num(totals.fresh)}
          sub="First-time buyers"
        />
        <MiniStat
          label="Returning rate"
          value={`${totals.returnRate.toFixed(0)}%`}
          sub="Repeat purchase share"
        />
        <MiniStat
          label="Avg. lifetime value"
          value={money(214)}
          sub="Per active customer"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="New vs. returning"
            subtitle="Customer mix over time"
            action={
              <div className="flex items-center gap-3 text-[12px] text-ink-2">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-[3px] bg-viz-1" /> Returning
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-[3px] bg-viz-2" /> New
                </span>
              </div>
            }
          />
          <div className="px-2 pb-3 pt-4">
            <CustomerMixChart data={series30} />
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Top customers"
            subtitle="By lifetime spend"
            action={
              <span className="inline-flex items-center gap-1 text-[12px] text-muted">
                <UserPlus size={14} /> Loyalty ready
              </span>
            }
          />
          <ul className="divide-y divide-line">
            {topCustomers.map((c) => (
              <li
                key={c.name}
                className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-surface-2"
              >
                <Avatar name={c.name} slot={hueIndex(c.name)} size={36} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-[14px] font-medium text-ink">
                      {c.name}
                    </span>
                    {c.tier === "VIP" && (
                      <Crown size={13} className="shrink-0 text-warning" />
                    )}
                  </div>
                  <div className="text-[12px] text-muted">
                    {c.visits} visits · {c.lastSeen}
                  </div>
                </div>
                <div className="text-right">
                  <div className="stat-value text-[14px] font-semibold tabular-nums text-ink">
                    {money(c.spend)}
                  </div>
                  <Badge tone={c.tier === "VIP" ? "brand" : "neutral"}>
                    {c.tier}
                  </Badge>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
