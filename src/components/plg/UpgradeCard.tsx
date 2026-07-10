import { Check, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "../ui/primitives";
import { money } from "../../lib/format";
import { nextPlan, usageMeters } from "../../data/store";

/**
 * Self-serve expansion nudge. Surfaces the value of the next tier in-context,
 * anchored to the real usage signal (transactions near the plan cap).
 */
export function UpgradeCard() {
  const txn = usageMeters.find((m) => m.key === "txn")!;
  const pct = Math.round((txn.used / txn.limit) * 100);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-brand/25 bg-gradient-to-br from-brand to-brand-ink p-5 text-white shadow-card">
      <div
        className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"
        aria-hidden
      />
      <div className="relative">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/15">
            <Sparkles size={15} />
          </span>
          <span className="text-[13px] font-semibold uppercase tracking-wide text-white/80">
            Recommended
          </span>
        </div>

        <h3 className="mt-3 text-[17px] font-semibold leading-snug">
          You're at {pct}% of your transaction limit
        </h3>
        <p className="mt-1 text-[13px] leading-relaxed text-white/80">
          Upgrade to <strong className="font-semibold text-white">{nextPlan.name}</strong>{" "}
          before you hit the cap and keep every sale flowing.
        </p>

        <ul className="mt-4 space-y-1.5">
          {nextPlan.perks.map((p) => (
            <li key={p} className="flex items-center gap-2 text-[13px] text-white/90">
              <Check size={15} className="shrink-0 text-white" strokeWidth={2.5} />
              {p}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center gap-3">
          <Button
            variant="secondary"
            className="border-transparent !bg-white !text-[#184f95] hover:!bg-white/90"
          >
            Upgrade to {nextPlan.name}
          </Button>
          <span className="text-[13px] text-white/80">
            {money(nextPlan.price)}
            <span className="text-white/60">/mo</span>
          </span>
        </div>

        <div className="mt-4 flex items-center gap-1.5 border-t border-white/15 pt-3 text-[12px] text-white/70">
          <TrendingUp size={13} />
          Merchants who upgrade grow revenue 2.3× faster on average
        </div>
      </div>
    </div>
  );
}
