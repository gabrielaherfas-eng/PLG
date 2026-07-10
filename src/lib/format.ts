/** Formatting helpers — locale-aware, tabular-friendly. */

const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const USD_CENTS = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const NUM = new Intl.NumberFormat("en-US");

const COMPACT = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export const money = (n: number, cents = false) =>
  (cents ? USD_CENTS : USD).format(n);

/** Compact currency for axes / tiles, e.g. $12.4k */
export const moneyCompact = (n: number) =>
  "$" + COMPACT.format(n).replace("$", "");

export const num = (n: number) => NUM.format(n);

export const compact = (n: number) => COMPACT.format(n);

export const pct = (n: number, digits = 0) =>
  `${n >= 0 ? "" : ""}${n.toFixed(digits)}%`;

/** Signed percentage delta, e.g. +12.4% / -3.1% */
export const delta = (n: number, digits = 1) =>
  `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(digits)}%`;

export const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** Deterministic hue index (0..5) from a string — stable avatar / tag colors. */
export const hueIndex = (s: string, slots = 6) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % slots;
};
