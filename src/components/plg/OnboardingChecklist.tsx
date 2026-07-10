import { useMemo, useState } from "react";
import { ArrowRight, Check, Clock, PartyPopper } from "lucide-react";
import { Badge, Button, ProgressBar, cx } from "../ui/primitives";
import { onboardingSteps, type OnboardingStep } from "../../data/store";

const impactTone = {
  Core: "brand",
  Growth: "good",
  Optional: "neutral",
} as const;

export function OnboardingChecklist() {
  const [steps, setSteps] = useState<OnboardingStep[]>(onboardingSteps);
  const done = steps.filter((s) => s.done).length;
  const pct = Math.round((done / steps.length) * 100);
  const complete = done === steps.length;

  const nextStep = useMemo(() => steps.find((s) => !s.done), [steps]);

  const toggle = (id: string) =>
    setSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s)),
    );

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-line bg-gradient-to-br from-brand-soft/60 to-transparent px-5 py-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[15px] font-semibold tracking-tight text-ink">
                {complete ? "You're all set up" : "Finish setting up"}
              </h3>
              {complete && (
                <PartyPopper size={16} className="text-brand" strokeWidth={2} />
              )}
            </div>
            <p className="mt-0.5 text-[13px] text-ink-2">
              {complete
                ? "Every core milestone is complete — nice work."
                : `${steps.length - done} steps left to unlock the full value of Aperture.`}
            </p>
          </div>
          <div className="text-right">
            <div className="stat-value text-[22px] font-semibold leading-none text-ink">
              {pct}%
            </div>
            <div className="text-[11px] text-muted">
              {done}/{steps.length} done
            </div>
          </div>
        </div>
        <ProgressBar value={pct} tone={complete ? "good" : "brand"} />
      </div>

      <ul className="divide-y divide-line">
        {steps.map((s) => (
          <li
            key={s.id}
            className={cx(
              "flex items-center gap-3 px-5 py-3 transition-colors",
              !s.done && s.id === nextStep?.id && "bg-brand-soft/30",
            )}
          >
            <button
              onClick={() => toggle(s.id)}
              aria-pressed={s.done}
              aria-label={s.done ? `Mark "${s.title}" not done` : `Mark "${s.title}" done`}
              className={cx(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                s.done
                  ? "border-brand bg-brand text-white"
                  : "border-line-strong text-transparent hover:border-brand",
              )}
            >
              <Check size={14} strokeWidth={3} />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span
                  className={cx(
                    "text-[14px] font-medium leading-snug",
                    s.done ? "text-muted line-through" : "text-ink",
                  )}
                >
                  {s.title}
                </span>
                <Badge tone={impactTone[s.impact]}>{s.impact}</Badge>
              </div>
              {!s.done && (
                <p className="mt-0.5 text-[12px] leading-snug text-muted">
                  {s.description}
                  <span className="ml-1.5 inline-flex items-center gap-1 whitespace-nowrap text-muted">
                    <Clock size={11} className="shrink-0" />
                    {s.minutes} min
                  </span>
                </p>
              )}
            </div>

            {!s.done && (
              <div className="flex shrink-0 items-center">
                <Button size="sm" variant="soft" className="group">
                  {s.cta}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
