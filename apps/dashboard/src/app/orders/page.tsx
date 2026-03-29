"use client";
import { useState } from "react";

type Order = {
  id: string;
  customer: string;
  items: string;
  total: string;
  status: "pending" | "preparing" | "ready" | "completed";
  time: string;
  ptsEarned: number;
  type: "dine-in" | "pre-order" | "delivery";
};

const allOrders: Order[] = [
  { id: "#0425", customer: "Đorđe Pavlović", items: "Kapučino M, Mafin sa borovnicom", total: "RSD 800", status: "pending", time: "Just now", ptsEarned: 18, type: "pre-order" },
  { id: "#0424", customer: "Ana Jovanović", items: "Late slana karamela L, Brauni", total: "RSD 1,035", status: "preparing", time: "3 min ago", ptsEarned: 22, type: "pre-order" },
  { id: "#0423", customer: "Marko Nikolić", items: "V60 Hario M, Avokado tost", total: "RSD 1,350", status: "preparing", time: "8 min ago", ptsEarned: 23, type: "dine-in" },
  { id: "#0422", customer: "Teodora Vasić", items: "Flat White S, Pannacotta sa mangom", total: "RSD 755", status: "ready", time: "12 min ago", ptsEarned: 18, type: "pre-order" },
  { id: "#0421", customer: "Stefan Petrović", items: "Late S, Mafin, Sirniki (3 kom)", total: "RSD 1,438", status: "completed", time: "18 min ago", ptsEarned: 26, type: "dine-in" },
  { id: "#0420", customer: "Jelena Đorđević", items: "Masala late M, Makaron (3 kom)", total: "RSD 835", status: "completed", time: "25 min ago", ptsEarned: 23, type: "delivery" },
  { id: "#0419", customer: "Nikola Ilić", items: "Amerikano M x2, Oraščići (3 kom)", total: "RSD 1,080", status: "completed", time: "34 min ago", ptsEarned: 28, type: "dine-in" },
  { id: "#0418", customer: "Sara Marković", items: "Kapućino vanila M", total: "RSD 563", status: "completed", time: "41 min ago", ptsEarned: 15, type: "pre-order" },
  { id: "#0417", customer: "Milica Stojanović", items: "Domaća kafa M, Vafl tuba", total: "RSD 700", status: "completed", time: "52 min ago", ptsEarned: 18, type: "dine-in" },
  { id: "#0416", customer: "Luka Popović", items: "Late bundeva M, Kolač Krompir", total: "RSD 910", status: "completed", time: "1h ago", ptsEarned: 23, type: "delivery" },
];

const statusConfig: Record<string, { label: string; bg: string; text: string }> = {
  pending: { label: "Pending", bg: "bg-blue-100", text: "text-blue-700" },
  preparing: { label: "Preparing", bg: "bg-yellow-100", text: "text-yellow-700" },
  ready: { label: "Ready", bg: "bg-green-100", text: "text-green-700" },
  completed: { label: "Completed", bg: "bg-gray-100", text: "text-gray-600" },
};

const typeConfig: Record<string, string> = {
  "dine-in": "🪑 Dine-in",
  "pre-order": "📱 Pre-order",
  "delivery": "🚗 Delivery",
};

export default function OrdersPage() {
  const [filter, setFilter] = useState("All");
  const statuses = ["All", "pending", "preparing", "ready", "completed"];
  const filtered = filter === "All" ? allOrders : allOrders.filter((o) => o.status === filter);

  const activeCount = allOrders.filter((o) => o.status !== "completed").length;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Orders</h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">{activeCount} active orders right now</p>
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        {(["pending", "preparing", "ready", "completed"] as const).map((s) => {
          const count = allOrders.filter((o) => o.status === s).length;
          const cfg = statusConfig[s];
          return (
            <div key={s} className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-4">
              <div className={`text-xs font-medium px-2 py-1 rounded-full ${cfg.bg} ${cfg.text} inline-block mb-2`}>{cfg.label}</div>
              <div className="text-2xl font-bold">{count}</div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-sm transition capitalize ${
              filter === s
                ? "bg-[var(--color-primary)] text-white"
                : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)]"
            }`}
          >
            {s === "All" ? "All" : statusConfig[s].label}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-3">
        {filtered.map((order) => {
          const cfg = statusConfig[order.status];
          return (
            <div key={order.id} className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-lg">{order.id}</span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${cfg.bg} ${cfg.text}`}>{cfg.label}</span>
                  <span className="text-xs text-[var(--color-text-muted)]">{typeConfig[order.type]}</span>
                </div>
                <span className="text-sm text-[var(--color-text-muted)]">{order.time}</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{order.customer}</div>
                  <div className="text-sm text-[var(--color-text-muted)] mt-1">{order.items}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold">{order.total}</div>
                  <div className="text-xs text-[var(--color-primary)]">+{order.ptsEarned} pts</div>
                </div>
              </div>
              {order.status !== "completed" && (
                <div className="flex gap-2 mt-4 pt-3 border-t border-[var(--color-border)]">
                  {order.status === "pending" && (
                    <button className="px-3 py-1.5 text-sm bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">Accept & Prepare</button>
                  )}
                  {order.status === "preparing" && (
                    <button className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition">Mark Ready</button>
                  )}
                  {order.status === "ready" && (
                    <button className="px-3 py-1.5 text-sm bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">Complete</button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
