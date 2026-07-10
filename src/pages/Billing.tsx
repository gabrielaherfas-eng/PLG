import { Check, CreditCard, Minus } from "lucide-react";
import { PageHeader } from "../components/layout/PageHeader";
import { Badge, Button, Card, CardHeader } from "../components/ui/primitives";
import { PlanUsage } from "../components/plg/PlanUsage";
import { money } from "../lib/format";
import { plan } from "../data/store";

const PLANS = [
  {
    name: "Starter",
    price: 0,
    tagline: "For getting started",
    current: false,
    features: {
      "Transactions / mo": "1,000",
      Locations: "1",
      "Team seats": "2",
      "Online store": false,
      "Loyalty program": false,
      "Smart insights": false,
      "Priority support": false,
    },
  },
  {
    name: "Growth",
    price: 79,
    tagline: "For growing merchants",
    current: true,
    features: {
      "Transactions / mo": "10,000",
      Locations: "5",
      "Team seats": "5",
      "Online store": true,
      "Loyalty program": true,
      "Smart insights": false,
      "Priority support": false,
    },
  },
  {
    name: "Scale",
    price: 199,
    tagline: "For multi-location brands",
    current: false,
    highlight: true,
    features: {
      "Transactions / mo": "Unlimited",
      Locations: "Unlimited",
      "Team seats": "Unlimited",
      "Online store": true,
      "Loyalty program": true,
      "Smart insights": true,
      "Priority support": true,
    },
  },
];

const FEATURE_ROWS = Object.keys(PLANS[0].features);

function Cell({ v }: { v: string | boolean }) {
  if (typeof v === "boolean")
    return v ? (
      <Check size={16} className="mx-auto text-good" strokeWidth={2.5} />
    ) : (
      <Minus size={16} className="mx-auto text-muted" strokeWidth={2} />
    );
  return <span className="stat-value tabular-nums">{v}</span>;
}

export function Billing() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Plan & billing"
        subtitle="Manage your subscription and usage"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Current plan */}
        <Card className="lg:col-span-1">
          <CardHeader
            title="Current plan"
            action={<Badge tone="brand">Active</Badge>}
          />
          <div className="p-5 pt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-[28px] font-semibold tracking-tight text-ink">
                {plan.name}
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="stat-value text-[20px] font-semibold text-ink">
                {money(plan.price)}
              </span>
              <span className="text-[13px] text-muted">/ month</span>
            </div>
            <p className="mt-3 flex items-center gap-2 text-[13px] text-muted">
              <CreditCard size={15} /> Renews {plan.renews}
            </p>
            <div className="mt-4 flex gap-2">
              <Button variant="secondary" className="flex-1">
                Manage
              </Button>
              <Button variant="secondary" className="flex-1">
                Invoices
              </Button>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-2">
          <PlanUsage />
        </div>
      </div>

      {/* Plan comparison */}
      <div className="mt-8">
        <h2 className="text-[16px] font-semibold tracking-tight text-ink">
          Compare plans
        </h2>
        <p className="mb-4 text-[13px] text-muted">
          Upgrade any time — changes are prorated automatically.
        </p>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-[13px]">
              <thead>
                <tr className="border-b border-line">
                  <th className="px-5 py-4 text-left" />
                  {PLANS.map((p) => (
                    <th key={p.name} className="px-5 py-4 text-center align-top">
                      <div className="flex flex-col items-center gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[15px] font-semibold text-ink">
                            {p.name}
                          </span>
                          {p.highlight && <Badge tone="brand">Best value</Badge>}
                        </div>
                        <div className="stat-value text-[20px] font-semibold text-ink">
                          {p.price === 0 ? "Free" : money(p.price)}
                          {p.price > 0 && (
                            <span className="text-[12px] font-normal text-muted">
                              /mo
                            </span>
                          )}
                        </div>
                        <span className="text-[12px] text-muted">{p.tagline}</span>
                        <div className="mt-2 w-full">
                          {p.current ? (
                            <Button
                              variant="secondary"
                              size="sm"
                              className="w-full"
                              disabled
                            >
                              Current plan
                            </Button>
                          ) : (
                            <Button
                              variant={p.highlight ? "primary" : "soft"}
                              size="sm"
                              className="w-full"
                            >
                              {p.price === 0 ? "Downgrade" : "Upgrade"}
                            </Button>
                          )}
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {FEATURE_ROWS.map((row) => (
                  <tr key={row} className="hover:bg-surface-2">
                    <td className="px-5 py-3 font-medium text-ink-2">{row}</td>
                    {PLANS.map((p) => (
                      <td
                        key={p.name}
                        className={`px-5 py-3 text-center text-ink-2 ${
                          p.current ? "bg-brand-soft/30" : ""
                        }`}
                      >
                        <Cell
                          v={p.features[row as keyof typeof p.features]}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
