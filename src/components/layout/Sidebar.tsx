import { NavLink } from "react-router-dom";
import { Aperture, LifeBuoy, Settings, X } from "lucide-react";
import { growthNav, primaryNav, type NavItem } from "./nav";
import { Badge, cx } from "../ui/primitives";
import { activation, plan } from "../../data/store";
import { ProgressBar } from "../ui/primitives";

function NavRow({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.to === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        cx(
          "group flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium transition-colors",
          isActive
            ? "bg-brand-soft text-brand-ink"
            : "text-ink-2 hover:bg-surface-2 hover:text-ink",
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            size={18}
            strokeWidth={2}
            className={cx(
              "shrink-0 transition-colors",
              isActive ? "text-brand" : "text-muted group-hover:text-ink-2",
            )}
          />
          <span className="flex-1">{item.label}</span>
          {item.badge && (
            <Badge tone="brand" className="ring-brand/30">
              {item.badge}
            </Badge>
          )}
        </>
      )}
    </NavLink>
  );
}

export function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const pct = Math.round(
    (activation.milestonesHit / activation.milestonesTotal) * 100,
  );

  return (
    <>
      {/* Mobile scrim */}
      <div
        onClick={onClose}
        className={cx(
          "fixed inset-0 z-30 bg-black/40 backdrop-blur-sm transition-opacity lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden
      />

      <aside
        className={cx(
          "fixed inset-y-0 left-0 z-40 flex w-[264px] flex-col border-r border-line bg-surface transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between gap-2 px-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
              <Aperture size={20} strokeWidth={2.2} />
            </span>
            <div className="leading-tight">
              <div className="text-[15px] font-semibold tracking-tight text-ink">
                Aperture
              </div>
              <div className="text-[11px] text-muted">POS · Merchant</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-muted hover:text-ink lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          <div className="space-y-1">
            {primaryNav.map((item) => (
              <NavRow key={item.to} item={item} onNavigate={onClose} />
            ))}
          </div>

          <div className="px-3 pb-1 pt-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Grow
            </span>
          </div>
          <div className="space-y-1">
            {growthNav.map((item) => (
              <NavRow key={item.to} item={item} onNavigate={onClose} />
            ))}
          </div>
        </nav>

        {/* Setup progress mini-card (PLG) */}
        <div className="mx-3 mb-3 rounded-xl border border-line bg-gradient-to-br from-brand-soft/60 to-surface-2 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-ink">Setup guide</span>
            <span className="stat-value text-[12px] font-semibold text-brand-ink">
              {pct}%
            </span>
          </div>
          <ProgressBar value={pct} className="mt-2" />
          <NavLink
            to="/growth"
            onClick={onClose}
            className="mt-2.5 inline-block text-[12px] font-medium text-brand-ink hover:underline"
          >
            Finish {activation.milestonesTotal - activation.milestonesHit} steps →
          </NavLink>
        </div>

        {/* Footer */}
        <div className="space-y-1 border-t border-line px-3 py-3">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink">
            <LifeBuoy size={18} strokeWidth={2} className="text-muted" />
            Help & docs
          </button>
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink">
            <Settings size={18} strokeWidth={2} className="text-muted" />
            Settings
          </button>
          <div className="flex items-center gap-2 rounded-xl px-3 py-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-viz-4 text-[12px] font-semibold text-white">
              RT
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="truncate text-[13px] font-medium text-ink">
                Rowan &amp; Thyme
              </div>
              <div className="truncate text-[11px] text-muted">
                {plan.name} plan
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
