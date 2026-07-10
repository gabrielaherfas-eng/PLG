import { Award, Target, TrendingUp, Zap } from "lucide-react";
import { PageHeader } from "../components/layout/PageHeader";
import { Badge, Card, CardHeader } from "../components/ui/primitives";
import { ActivationGauge } from "../components/plg/ActivationGauge";
import { OnboardingChecklist } from "../components/plg/OnboardingChecklist";
import { AdoptionFunnel } from "../components/plg/AdoptionFunnel";
import { RevenueMovementChart } from "../components/charts/RevenueMovementChart";
import { FeatureNudges } from "../components/plg/FeatureNudges";
import { UpgradeCard } from "../components/plg/UpgradeCard";
import { activation } from "../data/store";

function Metric({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: typeof Zap;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <Icon size={18} strokeWidth={2} />
      </span>
      <div>
        <div className="stat-value text-[18px] font-semibold leading-none text-ink">
          {value}
        </div>
        <div className="text-[12px] text-muted">{label}</div>
        <div className="sr-only">{sub}</div>
      </div>
    </div>
  );
}

export function Growth() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Growth"
        subtitle="Your activation, adoption, and expansion — in one place"
        actions={<Badge tone="brand">Product-led</Badge>}
      />

      {/* Activation hero */}
      <Card className="overflow-hidden">
        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[auto,1fr]">
          <div className="flex items-center justify-center lg:justify-start">
            <ActivationGauge value={activation.score} size={168} />
          </div>
          <div className="flex flex-col justify-center gap-5">
            <div>
              <h2 className="text-[18px] font-semibold tracking-tight text-ink">
                Your activation score is climbing
              </h2>
              <p className="mt-1 max-w-xl text-[14px] leading-relaxed text-ink-2">
                You've completed {activation.milestonesHit} of{" "}
                {activation.milestonesTotal} key milestones and reached first
                value in {activation.daysToValue} days. Merchants at your score
                grow revenue{" "}
                <span className="font-semibold text-ink">2.3× faster</span>.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              <Metric
                icon={TrendingUp}
                label="This month"
                value={`+${activation.score - activation.prev} pts`}
                sub="Activation change"
              />
              <Metric
                icon={Target}
                label="Milestones"
                value={`${activation.milestonesHit}/${activation.milestonesTotal}`}
                sub="Completed"
              />
              <Metric
                icon={Zap}
                label="Time to value"
                value={`${activation.daysToValue} days`}
                sub="From signup to first sale"
              />
              <Metric
                icon={Award}
                label="Percentile"
                value="Top 32%"
                sub="Among merchants"
              />
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card>
            <CardHeader
              title="Revenue movement"
              subtitle="New, expansion & churned revenue"
              action={
                <div className="flex items-center gap-3 text-[12px] text-ink-2">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-[3px] bg-viz-1" /> New
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-[3px] bg-viz-2" /> Expansion
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-[3px] bg-critical" /> Churned
                  </span>
                </div>
              }
            />
            <div className="px-2 pb-3 pt-4">
              <RevenueMovementChart />
            </div>
          </Card>

          <OnboardingChecklist />
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader
              title="Adoption funnel"
              subtitle="How merchants progress"
            />
            <div className="p-5 pt-4">
              <AdoptionFunnel />
            </div>
          </Card>

          <UpgradeCard />
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-3">
          <h2 className="text-[16px] font-semibold tracking-tight text-ink">
            Unlock more growth
          </h2>
          <p className="text-[13px] text-muted">
            Features proven to lift revenue for merchants like you.
          </p>
        </div>
        <FeatureNudges />
      </div>
    </div>
  );
}
