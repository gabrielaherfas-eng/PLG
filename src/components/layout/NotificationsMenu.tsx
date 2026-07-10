import { useEffect, useRef, useState } from "react";
import {
  Bell,
  CircleAlert,
  PartyPopper,
  TrendingUp,
  Users,
} from "lucide-react";
import { activity, type ActivityItem } from "../../data/store";
import { cx } from "../ui/primitives";

const kindMeta: Record<
  ActivityItem["kind"],
  { icon: typeof Bell; className: string }
> = {
  milestone: { icon: PartyPopper, className: "bg-brand-soft text-brand" },
  alert: { icon: CircleAlert, className: "bg-critical/10 text-critical" },
  sale: { icon: TrendingUp, className: "bg-good/10 text-good" },
  team: { icon: Users, className: "bg-viz-4/15 text-viz-4" },
};

function ago(mins: number) {
  if (mins < 60) return `${mins}m ago`;
  const h = Math.floor(mins / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export function NotificationsMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        aria-expanded={open}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
      >
        <Bell size={17} strokeWidth={2} />
        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-critical ring-2 ring-surface" />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[340px] origin-top-right animate-fade-in rounded-2xl border border-line bg-elevated shadow-pop">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="text-[14px] font-semibold text-ink">Activity</span>
            <button className="text-[12px] font-medium text-brand-ink hover:underline">
              Mark all read
            </button>
          </div>
          <ul className="max-h-[380px] divide-y divide-line overflow-y-auto">
            {activity.map((a) => {
              const meta = kindMeta[a.kind];
              const Icon = meta.icon;
              return (
                <li
                  key={a.id}
                  className="flex gap-3 px-4 py-3 transition-colors hover:bg-surface-2"
                >
                  <span
                    className={cx(
                      "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                      meta.className,
                    )}
                  >
                    <Icon size={15} strokeWidth={2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-medium text-ink">
                      {a.title}
                    </div>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-muted">
                      {a.detail}
                    </p>
                    <span className="mt-1 block text-[11px] text-muted">
                      {ago(a.minsAgo)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
