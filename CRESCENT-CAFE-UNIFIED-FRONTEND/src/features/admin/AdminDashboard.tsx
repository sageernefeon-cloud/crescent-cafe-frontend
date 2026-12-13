"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Bike, ChevronRight, ClipboardList, CreditCard, IndianRupee, ReceiptText, Tag, Users, UtensilsCrossed } from "lucide-react";
import { usePage } from "@/features/portal/usePage";
import { useApi } from "@/lib/use-api";
import { Feedback } from "@/components/ui/ui";
import { RowSkeleton, useDelayedFlag } from "@/components/ui/Skeleton";
import { humanize, money } from "@/lib/format";
import type { AdminDashboard as Dashboard, RefundRow } from "@/lib/models";

/** Counts up to the value, so a new sale is noticed. */
function useCountUp(value: number) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 600);
      setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return shown;
}

const shortcuts = [
  { href: "/admin/orders", label: "Orders", Icon: ClipboardList },
  { href: "/admin/menu", label: "Menu", Icon: UtensilsCrossed },
  { href: "/admin/riders", label: "Riders", Icon: Bike },
  { href: "/admin/payments", label: "Payments", Icon: CreditCard },
  { href: "/admin/customers", label: "Customers", Icon: Users },
  { href: "/admin/offers", label: "Offers", Icon: Tag },
];

export function AdminDashboard() {
  const page = usePage<Dashboard>("/admin/dashboard");
  const refunds = useApi<RefundRow[]>("/admin/refunds?limit=50", { live: true });
  const d = page.data;
  const showSkeleton = useDelayedFlag(page.status.loading && !d);
  const sales = useCountUp(d?.sales_today_paise ?? 0);
  const stuckRefunds = (refunds.data ?? []).filter((r) => r.status === "failed" || (r.status === "pending" && r.method === "cash")).length;
  const waiting = d ? [
    { href: "/admin/orders", count: d.pending_decisions ?? 0, title: "New orders to accept", note: "Customers are waiting", Icon: ClipboardList },
    { href: "/admin/payments", count: d.pending_counter_payments ?? 0, title: "Cash at the counter", note: "Confirm when received", Icon: IndianRupee },
    { href: "/admin/payments", count: stuckRefunds, title: "Refunds that need you", note: "Failed, or cash to return", Icon: ReceiptText },
  ].filter((r) => r.count > 0) : [];
  const states = Object.entries(d?.active_orders_by_status ?? {});
  const active = states.reduce((n, [, c]) => n + Number(c), 0);

  if (page.status.loading && !d) return <div className="portal-list">{showSkeleton ? <RowSkeleton rows={3} /> : <div style={{ minHeight: 300 }} />}</div>;
  return (
    <div className="dash">
      <Feedback {...page.status} loading={false} />
      {!!d?.setup_warnings?.length && <div className="notice" role="status"><b>Finish setting up before taking live orders</b><ul>{d.setup_warnings.map((w) => <li key={w}>{w}</li>)}</ul><Link className="text-link" href="/admin/settings">Open Settings <ArrowRight size={14} aria-hidden="true" /></Link></div>}

      <section className="dash-hero">
        <span><i className="dash-live" aria-hidden="true" />Sales today</span>
        <strong>{d ? money(sales) : "—"}</strong>
        <div>
          <p><b>{d?.orders_placed_today ?? "—"}</b>Orders today</p>
          <p><b>{d?.active_deliveries ?? "—"}</b>Delivering now</p>
          <p><b>{d?.available_riders ?? 0}</b>Riders free</p>
        </div>
      </section>

      <section className="dash-card" aria-label="Needs attention">
        <h2>Needs attention</h2>
        {waiting.length === 0 ? <p className="field-hint">All clear. Nothing is waiting for you.</p> : waiting.map(({ href, count, title, note, Icon }) =>
          <Link key={title} href={href} className="dash-task"><span className="dash-icon warn"><Icon size={18} aria-hidden="true" /></span><span><b>{title}</b><small>{note}</small></span><em>{count}</em><ChevronRight size={18} aria-hidden="true" /></Link>)}
      </section>

      <section className="dash-card">
        <h2>Kitchen right now <small>{active} in progress</small></h2>
        {states.map(([status, count]) => <div key={status} className="dash-bar"><span>{humanize(status)}</span><i><u style={{ width: `${active ? (Number(count) / active) * 100 : 0}%` }} /></i><b>{count}</b></div>)}
        {!states.length && <p className="field-hint">No orders in progress.</p>}
      </section>

      <nav className="dash-grid" aria-label="Shortcuts">
        {shortcuts.map(({ href, label, Icon }) => <Link key={href} href={href}><span className="dash-icon"><Icon size={20} aria-hidden="true" /></span>{label}</Link>)}
      </nav>
    </div>
  );
}
