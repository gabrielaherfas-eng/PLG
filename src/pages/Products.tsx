import { useMemo, useState } from "react";
import { AlertTriangle, Package, Plus, Search } from "lucide-react";
import { PageHeader } from "../components/layout/PageHeader";
import { Badge, Button, Card, CardHeader } from "../components/ui/primitives";
import { Segmented } from "../components/ui/Segmented";
import { BarList } from "../components/charts/BarList";
import { delta, money, num } from "../lib/format";
import { categories, products, type Product } from "../data/store";

type Filter = "all" | "low" | "top";

function stockState(p: Product) {
  if (p.stock === 0) return { tone: "critical" as const, label: "Out of stock" };
  if (p.stock <= p.reorderAt) return { tone: "warning" as const, label: "Low" };
  return { tone: "good" as const, label: "In stock" };
}

export function Products() {
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");

  const lowStock = products.filter((p) => p.stock <= p.reorderAt);

  const rows = useMemo(() => {
    let r = [...products];
    if (filter === "low") r = r.filter((p) => p.stock <= p.reorderAt);
    if (filter === "top") r = r.sort((a, b) => b.revenue - a.revenue).slice(0, 5);
    if (q.trim())
      r = r.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
    return r;
  }, [filter, q]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Products"
        subtitle={`${products.length} items · ${lowStock.length} need attention`}
        actions={
          <Button variant="primary">
            <Plus size={16} />
            Add product
          </Button>
        }
      />

      {/* Low-stock attention banner (product-led nudge) */}
      {lowStock.length > 0 && (
        <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-warning/30 bg-warning/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-warning/20 text-[#8a6100] dark:text-warning">
              <AlertTriangle size={18} strokeWidth={2} />
            </span>
            <div>
              <div className="text-[14px] font-semibold text-ink">
                {lowStock.length} products are low or out of stock
              </div>
              <p className="text-[13px] text-ink-2">
                Restock before your busiest hours to avoid lost sales.
              </p>
            </div>
          </div>
          <Button
            variant="secondary"
            className="border-warning/40"
            onClick={() => setFilter("low")}
          >
            Review low stock
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Catalog"
              subtitle="Units, revenue & inventory"
              action={
                <Segmented
                  size="sm"
                  options={[
                    { value: "all", label: "All" },
                    { value: "top", label: "Top" },
                    { value: "low", label: "Low stock" },
                  ]}
                  value={filter}
                  onChange={setFilter}
                  ariaLabel="Filter products"
                />
              }
            />
            <div className="px-5 pt-4">
              <div className="relative">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search products…"
                  className="h-9 w-full rounded-xl border border-line bg-surface pl-9 pr-3 text-[13px] text-ink placeholder:text-muted focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </div>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[620px] text-[13px]">
                <thead>
                  <tr className="border-b border-line text-left text-[12px] text-muted">
                    <th className="px-5 py-2.5 font-medium">Product</th>
                    <th className="px-5 py-2.5 text-right font-medium">Units</th>
                    <th className="px-5 py-2.5 text-right font-medium">Revenue</th>
                    <th className="px-5 py-2.5 text-right font-medium">Trend</th>
                    <th className="px-5 py-2.5 text-right font-medium">Stock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows.map((p) => {
                    const st = stockState(p);
                    return (
                      <tr
                        key={p.id}
                        className="transition-colors hover:bg-surface-2"
                      >
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-muted">
                              <Package size={15} />
                            </span>
                            <div className="min-w-0">
                              <div className="truncate font-medium text-ink">
                                {p.name}
                              </div>
                              <div className="truncate text-[12px] text-muted">
                                {p.category}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="stat-value px-5 py-3 text-right tabular-nums text-ink-2">
                          {num(p.units)}
                        </td>
                        <td className="stat-value px-5 py-3 text-right tabular-nums text-ink-2">
                          {money(p.revenue)}
                        </td>
                        <td className="px-5 py-3 text-right">
                          <span
                            className={`stat-value text-[12px] font-semibold tabular-nums ${
                              p.trend >= 0 ? "text-good" : "text-critical"
                            }`}
                          >
                            {delta(p.trend)}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right">
                          <Badge tone={st.tone}>
                            {st.label}
                            {p.stock > 0 && (
                              <span className="tabular-nums"> · {p.stock}</span>
                            )}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                  {rows.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-10 text-center text-[13px] text-muted"
                      >
                        No products match “{q}”.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <Card className="h-fit">
          <CardHeader
            title="Category mix"
            subtitle="Revenue share"
          />
          <div className="p-5 pt-4">
            <BarList
              rows={categories.map((c, i) => ({
                name: c.name,
                value: c.revenue,
                vizSlot: i + 1,
                label: `${c.share.toFixed(0)}%`,
              }))}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
