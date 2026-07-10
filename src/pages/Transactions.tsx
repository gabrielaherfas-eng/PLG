import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import { PageHeader } from "../components/layout/PageHeader";
import { Segmented } from "../components/ui/Segmented";
import { Badge, Button, Card } from "../components/ui/primitives";
import { money } from "../lib/format";
import { transactions, type TxnStatus } from "../data/store";

type StatusFilter = "all" | TxnStatus;

const statusTone: Record<TxnStatus, "good" | "warning" | "critical"> = {
  Completed: "good",
  Pending: "warning",
  Refunded: "critical",
};

function ago(mins: number) {
  if (mins < 60) return `${mins}m ago`;
  const h = Math.floor(mins / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export function Transactions() {
  const [status, setStatus] = useState<StatusFilter>("all");
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    let r = transactions;
    if (status !== "all") r = r.filter((t) => t.status === status);
    if (q.trim())
      r = r.filter(
        (t) =>
          t.customer.toLowerCase().includes(q.toLowerCase()) ||
          t.id.includes(q),
      );
    return r;
  }, [status, q]);

  const total = rows
    .filter((t) => t.status !== "Refunded")
    .reduce((a, t) => a + t.amount, 0);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Transactions"
        subtitle={`${rows.length} transactions · ${money(total, true)} in view`}
        actions={
          <Button variant="secondary">
            <Download size={16} />
            Export
          </Button>
        }
      />

      <Card>
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between">
          <Segmented
            options={[
              { value: "all", label: "All" },
              { value: "Completed", label: "Completed" },
              { value: "Pending", label: "Pending" },
              { value: "Refunded", label: "Refunded" },
            ]}
            value={status}
            onChange={setStatus}
            ariaLabel="Filter by status"
          />
          <div className="relative sm:w-72">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by customer or ID…"
              className="h-9 w-full rounded-xl border border-line bg-surface pl-9 pr-3 text-[13px] text-ink placeholder:text-muted focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-[13px]">
            <thead>
              <tr className="border-b border-line text-left text-[12px] text-muted">
                <th className="px-5 py-2.5 font-medium">Transaction</th>
                <th className="px-5 py-2.5 font-medium">Customer</th>
                <th className="px-5 py-2.5 text-right font-medium">Items</th>
                <th className="px-5 py-2.5 text-right font-medium">Amount</th>
                <th className="px-5 py-2.5 font-medium">Method</th>
                <th className="px-5 py-2.5 font-medium">Location</th>
                <th className="px-5 py-2.5 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((t) => (
                <tr key={t.id} className="transition-colors hover:bg-surface-2">
                  <td className="px-5 py-3">
                    <div className="stat-value font-medium text-ink tabular-nums">
                      {t.id}
                    </div>
                    <div className="text-[12px] text-muted">{ago(t.minsAgo)}</div>
                  </td>
                  <td className="px-5 py-3 text-ink-2">{t.customer}</td>
                  <td className="stat-value px-5 py-3 text-right tabular-nums text-ink-2">
                    {t.items}
                  </td>
                  <td className="stat-value px-5 py-3 text-right font-semibold tabular-nums text-ink">
                    {money(t.amount, true)}
                  </td>
                  <td className="px-5 py-3 text-ink-2">{t.method}</td>
                  <td className="px-5 py-3 text-ink-2">{t.location}</td>
                  <td className="px-5 py-3 text-right">
                    <Badge tone={statusTone[t.status]}>{t.status}</Badge>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-[13px] text-muted"
                  >
                    No transactions match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
