/**
 * Demo dataset for Aperture POS.
 *
 * All figures are generated once at module load from a seeded PRNG so the
 * dashboard is deterministic across reloads (charts don't jump) while still
 * looking like real, noisy merchant data. Swapping this module for a live API
 * client is the only change needed to make the dashboard real.
 */

// ---- Seeded PRNG (mulberry32) -------------------------------------------------
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(20260710);
const between = (min: number, max: number) => min + rnd() * (max - min);
const jitter = (base: number, spread: number) =>
  base * (1 + between(-spread, spread));

// "Today" is fixed so the demo reads consistently.
export const TODAY = new Date("2026-07-10T00:00:00");

const DAY_MS = 86_400_000;
const WEEKDAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// ---- Daily time series (last 90 days) ----------------------------------------
export interface DayPoint {
  date: Date;
  iso: string;
  label: string; // "Jul 3"
  weekday: string;
  gross: number;
  net: number;
  refunds: number;
  orders: number;
  newCustomers: number;
  returningCustomers: number;
}

function buildSeries(days: number): DayPoint[] {
  const out: DayPoint[] = [];
  // Gentle upward trend with weekly seasonality + noise.
  const base = 3400;
  const growthPerDay = 14; // steady product-led growth
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(TODAY.getTime() - i * DAY_MS);
    const dow = date.getDay();
    // Weekend uplift for a cafe/retail merchant.
    const seasonal =
      dow === 5 ? 1.28 : dow === 6 ? 1.42 : dow === 0 ? 1.12 : dow === 1 ? 0.82 : 1;
    const trend = base + growthPerDay * (days - i);
    const gross = Math.round(jitter(trend * seasonal, 0.11));
    const refunds = Math.round(gross * between(0.004, 0.02));
    const net = gross - refunds;
    const aov = between(18, 27);
    const orders = Math.max(1, Math.round(gross / aov));
    const newCustomers = Math.round(orders * between(0.14, 0.24));
    out.push({
      date,
      iso: date.toISOString().slice(0, 10),
      label: `${MONTH[date.getMonth()]} ${date.getDate()}`,
      weekday: WEEKDAY[dow],
      gross,
      net,
      refunds,
      orders,
      newCustomers,
      returningCustomers: orders - newCustomers,
    });
  }
  return out;
}

export const series90 = buildSeries(90);
export const series30 = series90.slice(-30);
export const series7 = series90.slice(-7);

export type RangeKey = "7d" | "30d" | "90d";
export const RANGE_LABEL: Record<RangeKey, string> = {
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "90d": "Last 90 days",
};
export function seriesFor(range: RangeKey): DayPoint[] {
  return range === "7d" ? series7 : range === "30d" ? series30 : series90;
}

// ---- KPI helpers --------------------------------------------------------------
export interface Kpi {
  key: string;
  label: string;
  value: number;
  prevValue: number;
  format: "money" | "number" | "pct" | "moneyCents";
  spark: number[];
  hint: string;
}

const sum = (arr: DayPoint[], k: keyof DayPoint) =>
  arr.reduce((a, d) => a + (d[k] as number), 0);

export function kpisFor(range: RangeKey): Kpi[] {
  const cur = seriesFor(range);
  const n = cur.length;
  // Previous equal-length window for comparison.
  const prevStart = series90.length - n * 2;
  const prev =
    prevStart >= 0 ? series90.slice(prevStart, prevStart + n) : cur;

  const grossCur = sum(cur, "gross");
  const grossPrev = sum(prev, "gross");
  const ordersCur = sum(cur, "orders");
  const ordersPrev = sum(prev, "orders");
  const refundsCur = sum(cur, "refunds");
  const refundsPrev = sum(prev, "refunds");
  const aovCur = grossCur / ordersCur;
  const aovPrev = grossPrev / ordersPrev;

  return [
    {
      key: "gross",
      label: "Gross sales",
      value: grossCur,
      prevValue: grossPrev,
      format: "money",
      spark: cur.map((d) => d.gross),
      hint: "Total value of all sales before refunds",
    },
    {
      key: "orders",
      label: "Orders",
      value: ordersCur,
      prevValue: ordersPrev,
      format: "number",
      spark: cur.map((d) => d.orders),
      hint: "Completed transactions in the period",
    },
    {
      key: "aov",
      label: "Avg. order value",
      value: aovCur,
      prevValue: aovPrev,
      format: "moneyCents",
      spark: cur.map((d) => d.gross / d.orders),
      hint: "Gross sales divided by order count",
    },
    {
      key: "refunds",
      label: "Refunds",
      value: refundsCur,
      prevValue: refundsPrev,
      format: "money",
      spark: cur.map((d) => d.refunds),
      hint: "Value returned to customers — lower is better",
    },
  ];
}

export const growthOf = (cur: number, prev: number) =>
  prev === 0 ? 0 : ((cur - prev) / prev) * 100;

/** Some KPIs (refunds) are "good when down" — direction flips the sentiment. */
export const KPI_LOWER_IS_BETTER = new Set(["refunds"]);

// ---- Sales by hour of day (heat curve) ---------------------------------------
export const salesByHour = Array.from({ length: 15 }, (_, i) => {
  const hour = 7 + i; // 7am – 9pm
  // Morning coffee peak + lunch + early-evening bump.
  const shape =
    0.3 +
    Math.exp(-((hour - 9) ** 2) / 4) * 1.0 +
    Math.exp(-((hour - 13) ** 2) / 5) * 0.8 +
    Math.exp(-((hour - 18) ** 2) / 6) * 0.5;
  return {
    hour,
    label: `${((hour + 11) % 12) + 1}${hour < 12 ? "a" : "p"}`,
    sales: Math.round(jitter(shape * 640, 0.08)),
  };
});

// ---- Category mix -------------------------------------------------------------
export interface CategoryRow {
  name: string;
  revenue: number;
  share: number;
  growth: number;
}
const rawCategories = [
  { name: "Espresso & Coffee", revenue: 148_400 },
  { name: "Bakery", revenue: 92_100 },
  { name: "Cold Drinks", revenue: 61_800 },
  { name: "Retail Beans", revenue: 39_500 },
  { name: "Merchandise", revenue: 18_200 },
];
const catTotal = rawCategories.reduce((a, c) => a + c.revenue, 0);
export const categories: CategoryRow[] = rawCategories.map((c) => ({
  ...c,
  share: (c.revenue / catTotal) * 100,
  growth: between(-6, 24),
}));

// ---- Payment methods ----------------------------------------------------------
export const paymentMethods = [
  { name: "Tap / Contactless", value: 43, vizSlot: 1 },
  { name: "Card — Chip", value: 27, vizSlot: 2 },
  { name: "Mobile Wallet", value: 19, vizSlot: 4 },
  { name: "Cash", value: 8, vizSlot: 3 },
  { name: "Gift Card", value: 3, vizSlot: 6 },
];

// ---- Top products -------------------------------------------------------------
export interface Product {
  id: string;
  name: string;
  category: string;
  units: number;
  revenue: number;
  margin: number;
  stock: number;
  reorderAt: number;
  trend: number;
}
export const products: Product[] = [
  { id: "p1", name: "Oat Flat White", category: "Espresso & Coffee", units: 4820, revenue: 24100, margin: 71, stock: 240, reorderAt: 80, trend: 14 },
  { id: "p2", name: "Cold Brew 16oz", category: "Cold Drinks", units: 3610, revenue: 18050, margin: 68, stock: 52, reorderAt: 60, trend: 22 },
  { id: "p3", name: "Almond Croissant", category: "Bakery", units: 2990, revenue: 13455, margin: 54, stock: 18, reorderAt: 40, trend: 9 },
  { id: "p4", name: "House Drip", category: "Espresso & Coffee", units: 5240, revenue: 12576, margin: 76, stock: 500, reorderAt: 120, trend: -3 },
  { id: "p5", name: "Matcha Latte", category: "Espresso & Coffee", units: 2140, revenue: 11770, margin: 66, stock: 96, reorderAt: 50, trend: 31 },
  { id: "p6", name: "Ethiopia Beans 12oz", category: "Retail Beans", units: 640, revenue: 12160, margin: 42, stock: 34, reorderAt: 25, trend: 6 },
  { id: "p7", name: "Avocado Toast", category: "Bakery", units: 1180, revenue: 10620, margin: 48, stock: 0, reorderAt: 30, trend: -12 },
  { id: "p8", name: "Aperture Tote", category: "Merchandise", units: 320, revenue: 6400, margin: 61, stock: 210, reorderAt: 40, trend: 4 },
];

// ---- Locations ----------------------------------------------------------------
export const locations = [
  { name: "Market Street", revenue: 142_300, orders: 6120, growth: 12.4, status: "Open" },
  { name: "Riverside", revenue: 98_700, orders: 4310, growth: 18.9, status: "Open" },
  { name: "Uptown Kiosk", revenue: 41_200, orders: 2440, growth: -4.2, status: "Open" },
  { name: "Airport T2", revenue: 77_600, orders: 5010, growth: 27.1, status: "New" },
];

// ---- Recent transactions ------------------------------------------------------
export type TxnStatus = "Completed" | "Refunded" | "Pending";
export interface Transaction {
  id: string;
  customer: string;
  items: number;
  amount: number;
  method: string;
  location: string;
  status: TxnStatus;
  minsAgo: number;
}
const firstNames = ["Ava", "Liam", "Noah", "Mia", "Ethan", "Zoe", "Kai", "Ivy", "Leo", "Nora", "Owen", "Ruby", "Milo", "Sage", "Jude", "Elle"];
const lastInit = ["R.", "C.", "M.", "K.", "T.", "S.", "B.", "L.", "P.", "W."];
const methods = ["Tap", "Chip", "Wallet", "Cash", "Gift Card"];
const locNames = locations.map((l) => l.name);
export const transactions: Transaction[] = Array.from({ length: 32 }, (_, i) => {
  const roll = rnd();
  const status: TxnStatus =
    roll > 0.94 ? "Refunded" : roll > 0.88 ? "Pending" : "Completed";
  const items = Math.ceil(between(1, 6));
  return {
    id: `#${(48210 - i).toString()}`,
    customer: `${firstNames[Math.floor(rnd() * firstNames.length)]} ${lastInit[Math.floor(rnd() * lastInit.length)]}`,
    items,
    amount: Math.round(items * between(4.2, 9.8) * 100) / 100,
    method: methods[Math.floor(rnd() * methods.length)],
    location: locNames[Math.floor(rnd() * locNames.length)],
    status,
    minsAgo: Math.round(between(1, 620) * (i + 1) * 0.12),
  };
});

// ---- Top customers ------------------------------------------------------------
export const topCustomers = [
  { name: "Dana Whitfield", visits: 84, spend: 1842, tier: "VIP", lastSeen: "2h ago" },
  { name: "Marcus Lin", visits: 61, spend: 1320, tier: "VIP", lastSeen: "1d ago" },
  { name: "Priya Nadar", visits: 52, spend: 1104, tier: "Regular", lastSeen: "5h ago" },
  { name: "Theo Vasquez", visits: 47, spend: 968, tier: "Regular", lastSeen: "3d ago" },
  { name: "Amara Osei", visits: 39, spend: 812, tier: "Regular", lastSeen: "Just now" },
];

// ---- Team performance ---------------------------------------------------------
export const team = [
  { name: "Jordan Ellis", role: "Store Lead", sales: 38200, orders: 1840, tips: 92 },
  { name: "Sam Rivera", role: "Barista", sales: 29400, orders: 1610, tips: 88 },
  { name: "Casey Wu", role: "Barista", sales: 27650, orders: 1502, tips: 94 },
  { name: "Riley Fox", role: "Cashier", sales: 21100, orders: 1290, tips: 81 },
];

// ============================================================================
//  PLG layer — activation, onboarding, plan usage, feature adoption, growth
// ============================================================================

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  done: boolean;
  cta: string;
  minutes: number;
  impact: "Core" | "Growth" | "Optional";
}
export const onboardingSteps: OnboardingStep[] = [
  { id: "s1", title: "Connect a payment provider", description: "Start accepting cards, tap & mobile wallets.", done: true, cta: "Connected", minutes: 3, impact: "Core" },
  { id: "s2", title: "Add your product catalog", description: "Import items or add them by hand to ring up sales.", done: true, cta: "Manage catalog", minutes: 8, impact: "Core" },
  { id: "s3", title: "Take your first sale", description: "Run a live or test transaction end-to-end.", done: true, cta: "View sales", minutes: 2, impact: "Core" },
  { id: "s4", title: "Invite a teammate", description: "Give staff their own logins and track performance.", done: true, cta: "Team settings", minutes: 2, impact: "Growth" },
  { id: "s5", title: "Set up a loyalty program", description: "Reward repeat customers — merchants see +18% return rate.", done: false, cta: "Enable loyalty", minutes: 6, impact: "Growth" },
  { id: "s6", title: "Launch an online store", description: "Sell beyond the counter with a synced web storefront.", done: false, cta: "Start selling online", minutes: 12, impact: "Growth" },
  { id: "s7", title: "Turn on smart insights", description: "Get weekly AI summaries of what's driving your revenue.", done: false, cta: "Enable insights", minutes: 1, impact: "Optional" },
];

export const activation = {
  score: 72, // 0–100 activation score
  prev: 61,
  milestonesHit: onboardingSteps.filter((s) => s.done).length,
  milestonesTotal: onboardingSteps.length,
  daysToValue: 4,
};

// Feature adoption funnel (product-qualified progression).
export const adoptionFunnel = [
  { stage: "Signed up", value: 100, vizStep: "#86b6ef" },
  { stage: "First sale", value: 88, vizStep: "#5598e7" },
  { stage: "Catalog built", value: 74, vizStep: "#3987e5" },
  { stage: "Team invited", value: 51, vizStep: "#2a78d6" },
  { stage: "Loyalty live", value: 33, vizStep: "#1c5cab" },
];

// Feature discovery cards (contextual, PLG nudges).
export interface FeatureNudge {
  id: string;
  title: string;
  body: string;
  cta: string;
  metric: string;
  icon: "sparkles" | "gift" | "globe" | "bot";
}
export const featureNudges: FeatureNudge[] = [
  { id: "f1", title: "Loyalty pays for itself", body: "Merchants who launch loyalty see repeat visits climb within 30 days.", cta: "Enable loyalty", metric: "+18% repeat rate", icon: "gift" },
  { id: "f2", title: "Sell online in an afternoon", body: "Publish a storefront that stays in sync with your counter inventory.", cta: "Start online store", metric: "+11% avg. revenue", icon: "globe" },
  { id: "f3", title: "Let AI watch the numbers", body: "Weekly smart insights surface what changed and what to do next.", cta: "Turn on insights", metric: "1-click setup", icon: "sparkles" },
];

// ---- Plan & usage -------------------------------------------------------------
export interface UsageMeter {
  key: string;
  label: string;
  used: number;
  limit: number;
  unit: string;
  hint: string;
}
export const plan = {
  name: "Growth",
  price: 79,
  renews: "Aug 1, 2026",
  seatsUsed: 4,
  seatsLimit: 5,
};
export const usageMeters: UsageMeter[] = [
  { key: "txn", label: "Monthly transactions", used: 8420, limit: 10000, unit: "txns", hint: "Resets Aug 1" },
  { key: "locations", label: "Locations", used: 4, limit: 5, unit: "locations", hint: "Add up to 5 on Growth" },
  { key: "seats", label: "Team seats", used: 4, limit: 5, unit: "seats", hint: "1 seat remaining" },
  { key: "storage", label: "Catalog items", used: 742, limit: 1000, unit: "items", hint: "258 items remaining" },
];

export const nextPlan = {
  name: "Scale",
  price: 199,
  perks: [
    "Unlimited transactions & locations",
    "Advanced inventory forecasting",
    "Priority 24/7 support",
    "Custom roles & audit logs",
  ],
};

// Monthly Recurring Revenue trend for the merchant's own subscription-ish view
// (used on the Growth page as an "expansion" narrative).
export const revenueRetention = series90
  .filter((_, i) => i % 6 === 0)
  .map((d, i) => ({
    label: d.label,
    new: Math.round(1200 + i * 45 + between(-80, 120)),
    expansion: Math.round(400 + i * 30 + between(-40, 90)),
    churned: -Math.round(200 + between(0, 160)),
  }));

// ---- Alerts / activity feed ---------------------------------------------------
export interface ActivityItem {
  id: string;
  kind: "sale" | "milestone" | "alert" | "team";
  title: string;
  detail: string;
  minsAgo: number;
}
export const activity: ActivityItem[] = [
  { id: "a1", kind: "milestone", title: "Activation score hit 72", detail: "Up 11 points this month — you're outpacing 68% of merchants.", minsAgo: 22 },
  { id: "a2", kind: "alert", title: "Avocado Toast is out of stock", detail: "Sold out at Market Street — restock to avoid lost sales.", minsAgo: 54 },
  { id: "a3", kind: "sale", title: "Record Friday at Airport T2", detail: "$4,910 in sales — a new single-day high for this location.", minsAgo: 120 },
  { id: "a4", kind: "team", title: "Casey Wu earned top tips", detail: "94% tip rate across 1,502 orders this period.", minsAgo: 240 },
  { id: "a5", kind: "milestone", title: "You crossed 8,000 monthly transactions", detail: "84% of your Growth plan limit — heads up as you scale.", minsAgo: 320 },
];
