import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------------ Card -- */
export function Card({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cx("card", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
  className,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex items-start justify-between gap-3 px-5 pt-5",
        className,
      )}
    >
      <div className="min-w-0">
        <h3 className="text-[15px] font-semibold tracking-tight text-ink">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-0.5 text-[13px] text-muted">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------- Button -- */
type ButtonVariant = "primary" | "secondary" | "ghost" | "soft";
type ButtonSize = "sm" | "md";

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-150 " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand " +
  "disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap";

const btnVariant: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white hover:brightness-110 active:brightness-95 shadow-sm",
  secondary:
    "border border-line bg-surface text-ink hover:bg-surface-2 active:bg-surface-2",
  ghost: "text-ink-2 hover:bg-surface-2 hover:text-ink",
  soft: "bg-brand-soft text-brand-ink hover:brightness-105",
};

const btnSize: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-10 px-4 text-sm",
};

export function Button({
  variant = "secondary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      className={cx(btnBase, btnVariant[variant], btnSize[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ----------------------------------------------------------------- Badge -- */
type Tone = "neutral" | "brand" | "good" | "warning" | "critical" | "serious";

const badgeTone: Record<Tone, string> = {
  neutral: "bg-surface-2 text-ink-2 ring-line",
  brand: "bg-brand-soft text-brand-ink ring-brand/20",
  good: "bg-good/10 text-good ring-good/20",
  warning: "bg-warning/15 text-[#8a6100] dark:text-warning ring-warning/25",
  serious: "bg-serious/15 text-serious ring-serious/25",
  critical: "bg-critical/10 text-critical ring-critical/20",
};

export function Badge({
  tone = "neutral",
  className,
  children,
  icon,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset",
        badgeTone[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

/* --------------------------------------------------------------- Divider -- */
export function Divider({ className }: { className?: string }) {
  return <div className={cx("h-px w-full bg-line", className)} />;
}

/* ---------------------------------------------------------- ProgressBar -- */
export function ProgressBar({
  value,
  tone = "brand",
  className,
  trackClassName,
}: {
  value: number; // 0–100
  tone?: "brand" | "good" | "warning" | "critical";
  className?: string;
  trackClassName?: string;
}) {
  const pct = Math.max(0, Math.min(100, value));
  const fill =
    tone === "good"
      ? "bg-good"
      : tone === "warning"
        ? "bg-warning"
        : tone === "critical"
          ? "bg-critical"
          : "bg-brand";
  return (
    <div
      className={cx(
        "h-2 w-full overflow-hidden rounded-full bg-surface-2",
        trackClassName,
      )}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cx(
          "h-full rounded-full transition-[width] duration-700 ease-out",
          fill,
          className,
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

/* ---------------------------------------------------------------- Avatar -- */
export function Avatar({
  name,
  slot,
  size = 32,
}: {
  name: string;
  slot: number; // 0–5 viz slot
  size?: number;
}) {
  const inits = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `rgb(var(--viz-${slot + 1}))`,
      }}
      aria-hidden
    >
      {inits}
    </span>
  );
}
