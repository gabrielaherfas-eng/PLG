import { useState } from "react";
import { ArrowRight, Bot, Gift, Globe, Sparkles, X } from "lucide-react";
import { Badge, Button } from "../ui/primitives";
import { featureNudges, type FeatureNudge } from "../../data/store";

const icons = {
  sparkles: Sparkles,
  gift: Gift,
  globe: Globe,
  bot: Bot,
};

function NudgeCard({
  nudge,
  onDismiss,
}: {
  nudge: FeatureNudge;
  onDismiss: (id: string) => void;
}) {
  const Icon = icons[nudge.icon];
  return (
    <div className="group relative flex flex-col rounded-2xl border border-line bg-surface p-4 shadow-card transition-shadow hover:shadow-pop">
      <button
        onClick={() => onDismiss(nudge.id)}
        aria-label="Dismiss suggestion"
        className="absolute right-3 top-3 text-muted opacity-0 transition-opacity hover:text-ink-2 group-hover:opacity-100"
      >
        <X size={15} />
      </button>
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <Icon size={17} strokeWidth={2} />
        </span>
        <Badge tone="good">{nudge.metric}</Badge>
      </div>
      <h4 className="mt-3 text-[14px] font-semibold text-ink">{nudge.title}</h4>
      <p className="mt-1 flex-1 text-[13px] leading-relaxed text-muted">
        {nudge.body}
      </p>
      <Button size="sm" variant="soft" className="mt-3 w-fit group/btn">
        {nudge.cta}
        <ArrowRight
          size={14}
          className="transition-transform group-hover/btn:translate-x-0.5"
        />
      </Button>
    </div>
  );
}

export function FeatureNudges() {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const visible = featureNudges.filter((n) => !dismissed.has(n.id));
  if (visible.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {visible.map((n) => (
        <NudgeCard
          key={n.id}
          nudge={n}
          onDismiss={(id) => setDismissed((s) => new Set(s).add(id))}
        />
      ))}
    </div>
  );
}
