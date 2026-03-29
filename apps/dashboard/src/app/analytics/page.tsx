"use client";
import { useState, type ReactNode } from "react";
import { Star, Gift, Coffee, RotateCw, Flame, Ticket, Trophy, Package } from "lucide-react";

const dailyRevenue = [
  { day: "Mon", revenue: 124500, orders: 186 },
  { day: "Tue", revenue: 118200, orders: 172 },
  { day: "Wed", revenue: 132800, orders: 198 },
  { day: "Thu", revenue: 128400, orders: 189 },
  { day: "Fri", revenue: 156200, orders: 231 },
  { day: "Sat", revenue: 168900, orders: 254 },
  { day: "Sun", revenue: 142300, orders: 212 },
];

const monthlyRevenue = [
  { month: "Oct", revenue: 2840000 },
  { month: "Nov", revenue: 3120000 },
  { month: "Dec", revenue: 3580000 },
  { month: "Jan", revenue: 3210000 },
  { month: "Feb", revenue: 3450000 },
  { month: "Mar", revenue: 3960000 },
];

const topItems = [
  { name: "Late S", sold: 284, revenue: "RSD 99,400", trend: "+12%", up: true },
  { name: "Kapučino M", sold: 196, revenue: "RSD 88,200", trend: "+8%", up: true },
  { name: "Late slana karamela M", sold: 142, revenue: "RSD 81,650", trend: "+24%", up: true },
  { name: "Mafin sa borovnicom", sold: 118, revenue: "RSD 41,300", trend: "+15%", up: true },
  { name: "Sirniki (3 kom)", sold: 95, revenue: "RSD 70,110", trend: "+6%", up: true },
  { name: "Flat White S", sold: 89, revenue: "RSD 37,825", trend: "+18%", up: true },
  { name: "Masala late M", sold: 78, revenue: "RSD 44,850", trend: "+32%", up: true },
  { name: "Avokado tost", sold: 72, revenue: "RSD 55,800", trend: "+9%", up: true },
  { name: "Pannacotta sa mangom", sold: 68, revenue: "RSD 22,440", trend: "-3%", up: false },
  { name: "Matcha late M", sold: 64, revenue: "RSD 36,032", trend: "+41%", up: true },
];

const peakHours = [
  { hour: "07:00", pct: 15 }, { hour: "08:00", pct: 65 }, { hour: "09:00", pct: 95 },
  { hour: "10:00", pct: 80 }, { hour: "11:00", pct: 55 }, { hour: "12:00", pct: 70 },
  { hour: "13:00", pct: 60 }, { hour: "14:00", pct: 35 }, { hour: "15:00", pct: 40 },
  { hour: "16:00", pct: 50 }, { hour: "17:00", pct: 45 }, { hour: "18:00", pct: 30 },
  { hour: "19:00", pct: 15 },
];

const loyaltyMetrics: { label: string; value: string; sub: string; icon: ReactNode }[] = [
  { label: "Points Issued", value: "48,200", sub: "this month", icon: <Star className="w-6 h-6 text-yellow-500" /> },
  { label: "Points Redeemed", value: "12,400", sub: "25.7% redemption rate", icon: <Gift className="w-6 h-6 text-pink-500" /> },
  { label: "Stamps Completed", value: "142", sub: "free coffees given", icon: <Coffee className="w-6 h-6 text-amber-700" /> },
  { label: "Spins Today", value: "387", sub: "of 1,636 eligible", icon: <RotateCw className="w-6 h-6 text-blue-500" /> },
  { label: "Active Streaks", value: "707", sub: "43% of members", icon: <Flame className="w-6 h-6 text-orange-500" /> },
  { label: "Referrals", value: "38", sub: "this month, +14 vs last", icon: <Ticket className="w-6 h-6 text-purple-500" /> },
];

const categoryBreakdown = [
  { category: "Kafe", revenue: 1420000, pct: 36, orders: 2840, color: "bg-amber-700" },
  { category: "Specijalna kafa", revenue: 980000, pct: 25, orders: 1720, color: "bg-orange-500" },
  { category: "Dezerti", revenue: 620000, pct: 16, orders: 1780, color: "bg-pink-500" },
  { category: "Snekovi", revenue: 440000, pct: 11, orders: 580, color: "bg-green-500" },
  { category: "Ostali napici", revenue: 310000, pct: 8, orders: 620, color: "bg-blue-500" },
  { category: "Čaj", revenue: 190000, pct: 4, orders: 507, color: "bg-emerald-500" },
];

const customerGrowth = [
  { month: "Oct", total: 920, new: 145 },
  { month: "Nov", total: 1080, new: 160 },
  { month: "Dec", total: 1240, new: 160 },
  { month: "Jan", total: 1380, new: 140 },
  { month: "Feb", total: 1510, new: 130 },
  { month: "Mar", total: 1636, new: 126 },
];

const subscriptionStats = [
  { plan: "Starter (€19)", subs: 89, revenue: "€1,691", churn: "4.2%", avgMonths: "3.8" },
  { plan: "Daily (€29)", subs: 142, revenue: "€4,118", churn: "2.1%", avgMonths: "5.2" },
  { plan: "VIP (€49)", subs: 34, revenue: "€1,666", churn: "1.4%", avgMonths: "7.1" },
];

const tierDistribution = [
  { tier: "Bronze", count: 486, pct: 30, color: "bg-amber-700" },
  { tier: "Silver", count: 572, pct: 35, color: "bg-gray-400" },
  { tier: "Gold", count: 398, pct: 24, color: "bg-yellow-500" },
  { tier: "VIP", count: 180, pct: 11, color: "bg-purple-600" },
];

const spinWheelStats = [
  { prize: "Free Coffee", count: 48, pct: 4, color: "bg-amber-600" },
  { prize: "-20% Off", count: 156, pct: 13, color: "bg-orange-500" },
  { prize: "Free Mug", count: 28, pct: 2, color: "bg-green-600" },
  { prize: "+50 Points", count: 312, pct: 26, color: "bg-blue-500" },
  { prize: "Spin Again", count: 245, pct: 21, color: "bg-purple-500" },
  { prize: "-10% Off", count: 398, pct: 34, color: "bg-red-500" },
];

const recentActivity = [
  { event: "Đorđe Pavlović hit 30-day streak", time: "2 min ago", type: "streak" },
  { event: "Ana Jovanović upgraded to Gold tier", time: "18 min ago", type: "tier" },
  { event: "Marko Nikolić redeemed VIP Branded Mug", time: "34 min ago", type: "reward" },
  { event: "Sara Marković completed stamp card #1", time: "1h ago", type: "stamp" },
  { event: "Nikola Ilić won Free Coffee on spin wheel", time: "1h ago", type: "spin" },
  { event: "Teodora Vasić referred Mila Kostić", time: "2h ago", type: "referral" },
  { event: "Stefan Petrović subscribed to Daily plan", time: "3h ago", type: "subscription" },
  { event: "Milica Stojanović earned +25 streak bonus (Day 3)", time: "4h ago", type: "streak" },
];

const activityIcons: Record<string, ReactNode> = {
  streak: <Flame className="w-5 h-5 text-orange-500" />,
  tier: <Trophy className="w-5 h-5 text-yellow-500" />,
  reward: <Gift className="w-5 h-5 text-pink-500" />,
  stamp: <Coffee className="w-5 h-5 text-amber-700" />,
  spin: <RotateCw className="w-5 h-5 text-blue-500" />,
  referral: <Ticket className="w-5 h-5 text-purple-500" />,
  subscription: <Package className="w-5 h-5 text-green-600" />,
};

const maxDailyRevenue = Math.max(...dailyRevenue.map((d) => d.revenue));
const maxMonthlyRevenue = Math.max(...monthlyRevenue.map((d) => d.revenue));
const maxCustomerGrowth = Math.max(...customerGrowth.map((d) => d.total));

type SectionKey = "summary" | "weeklyRevenue" | "monthlyRevenue" | "customerGrowth" | "peakHours" | "categoryBreakdown" | "loyalty" | "tiers" | "spinWheel" | "subscriptions" | "topItems" | "activity";

const sectionLabels: Record<SectionKey, string> = {
  summary: "Summary Cards",
  weeklyRevenue: "Weekly Revenue",
  monthlyRevenue: "Monthly Revenue Trend",
  customerGrowth: "Customer Growth",
  peakHours: "Peak Hours",
  categoryBreakdown: "Revenue by Category",
  loyalty: "Loyalty Engagement",
  tiers: "Tier Distribution",
  spinWheel: "Spin Wheel Results",
  subscriptions: "Subscription Plans",
  topItems: "Top Selling Items",
  activity: "Recent Loyalty Activity",
};

const allSections = Object.keys(sectionLabels) as SectionKey[];

export default function AnalyticsPage() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [visible, setVisible] = useState<Record<SectionKey, boolean>>(() =>
    Object.fromEntries(allSections.map((k) => [k, true])) as Record<SectionKey, boolean>
  );

  const toggle = (key: SectionKey) => {
    setVisible((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalWeeklyRevenue = dailyRevenue.reduce((s, d) => s + d.revenue, 0);
  const totalWeeklyOrders = dailyRevenue.reduce((s, d) => s + d.orders, 0);
  const avgOrderValue = Math.round(totalWeeklyRevenue / totalWeeklyOrders);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">Performance overview for CVET Cafe.</p>
        </div>
        <button
          onClick={() => setSettingsOpen(true)}
          className="p-2.5 rounded-lg border border-[var(--color-border)] hover:bg-gray-50 transition"
          title="Configure visible sections"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
      </div>

      {/* Settings Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSettingsOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)]">
              <h3 className="text-lg font-semibold">Customize Dashboard</h3>
              <button onClick={() => setSettingsOpen(false)} className="p-1 hover:bg-gray-100 rounded-lg transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="p-5 space-y-1 max-h-[60vh] overflow-y-auto">
              {allSections.map((key) => (
                <label key={key} className="flex items-center justify-between py-3 px-3 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                  <span className="text-sm font-medium">{sectionLabels[key]}</span>
                  <button
                    onClick={() => toggle(key)}
                    className={`relative w-11 h-6 rounded-full transition-colors ${visible[key] ? "bg-[var(--color-primary)]" : "bg-gray-300"}`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${visible[key] ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </label>
              ))}
            </div>
            <div className="p-4 border-t border-[var(--color-border)] flex justify-between">
              <button
                onClick={() => setVisible(Object.fromEntries(allSections.map((k) => [k, true])) as Record<SectionKey, boolean>)}
                className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition"
              >
                Show All
              </button>
              <button
                onClick={() => setSettingsOpen(false)}
                className="px-4 py-2 text-sm bg-[var(--color-primary)] text-white rounded-lg hover:opacity-90 transition"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      {visible.summary && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Weekly Revenue", value: `RSD ${totalWeeklyRevenue.toLocaleString()}`, change: "+11%", up: true },
            { label: "Weekly Orders", value: totalWeeklyOrders.toLocaleString(), change: "+8%", up: true },
            { label: "Avg Order Value", value: `RSD ${avgOrderValue}`, change: "-2%", up: false },
            { label: "New Members (Mar)", value: "126", change: "+14%", up: true },
          ].map((s) => (
            <div key={s.label} className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-5">
              <div className="text-sm text-[var(--color-text-muted)] mb-1">{s.label}</div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className={`text-xs mt-1 ${s.up ? "text-green-600" : "text-red-500"}`}>{s.change} vs last period</div>
            </div>
          ))}
        </div>
      )}

      {/* Weekly Revenue Chart */}
      {visible.weeklyRevenue && (
        <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6 mb-6">
          <h2 className="text-lg font-semibold mb-6">Weekly Revenue</h2>
          <div className="flex items-end gap-3" style={{ height: 200 }}>
            {dailyRevenue.map((d) => {
              const barH = Math.round((d.revenue / maxDailyRevenue) * 160);
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center justify-end h-full">
                  <div className="text-xs font-medium text-[var(--color-text-muted)] mb-1">RSD {(d.revenue / 1000).toFixed(0)}k</div>
                  <div className="text-[10px] text-[var(--color-text-muted)] mb-1">{d.orders} orders</div>
                  <div className="w-full rounded-t-lg bg-[var(--color-primary)]" style={{ height: barH }} />
                  <div className="text-xs font-medium mt-2">{d.day}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Monthly Revenue + Customer Growth */}
      {(visible.monthlyRevenue || visible.customerGrowth) && (
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {visible.monthlyRevenue && (
            <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
              <h2 className="text-lg font-semibold mb-4">Monthly Revenue Trend</h2>
              <div className="flex items-end gap-3" style={{ height: 180 }}>
                {monthlyRevenue.map((d) => {
                  const barH = Math.round((d.revenue / maxMonthlyRevenue) * 140);
                  return (
                    <div key={d.month} className="flex-1 flex flex-col items-center justify-end h-full">
                      <div className="text-xs text-[var(--color-text-muted)] mb-1">{(d.revenue / 1000000).toFixed(1)}M</div>
                      <div className="w-full rounded-t-lg bg-green-500" style={{ height: barH }} />
                      <div className="text-xs font-medium mt-2">{d.month}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {visible.customerGrowth && (
            <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
              <h2 className="text-lg font-semibold mb-4">Customer Growth</h2>
              <div className="flex items-end gap-3" style={{ height: 180 }}>
                {customerGrowth.map((d) => {
                  const totalH = Math.round((d.total / maxCustomerGrowth) * 140);
                  const newH = Math.round((d.new / d.total) * totalH);
                  const existH = totalH - newH;
                  return (
                    <div key={d.month} className="flex-1 flex flex-col items-center justify-end h-full">
                      <div className="text-xs text-[var(--color-text-muted)] mb-1">{d.total}</div>
                      <div className="w-full rounded-t overflow-hidden">
                        <div className="w-full bg-blue-300" style={{ height: newH }} />
                        <div className="w-full bg-blue-600" style={{ height: existH }} />
                      </div>
                      <div className="text-xs font-medium mt-2">{d.month}</div>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-4 mt-3 text-xs text-[var(--color-text-muted)]">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-600" />Existing</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-300" />New</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Peak Hours + Category Breakdown */}
      {(visible.peakHours || visible.categoryBreakdown) && (
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {visible.peakHours && (
            <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
              <h2 className="text-lg font-semibold mb-4">Peak Hours</h2>
              <div className="flex items-end gap-1" style={{ height: 140 }}>
                {peakHours.map((h) => {
                  const barH = Math.round((h.pct / 100) * 110);
                  return (
                    <div key={h.hour} className="flex-1 flex flex-col items-center justify-end h-full">
                      <div
                        className={`w-full rounded-t ${h.pct > 70 ? "bg-red-400" : h.pct > 40 ? "bg-yellow-400" : "bg-green-400"}`}
                        style={{ height: barH }}
                      />
                      <div className="text-[10px] text-[var(--color-text-muted)] mt-1">{h.hour.split(":")[0]}</div>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" />Busy</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-400" />Moderate</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400" />Quiet</span>
              </div>
            </div>
          )}

          {visible.categoryBreakdown && (
            <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
              <h2 className="text-lg font-semibold mb-4">Revenue by Category</h2>
              <div className="space-y-3">
                {categoryBreakdown.map((c) => (
                  <div key={c.category}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="font-medium">{c.category}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[var(--color-text-muted)]">{c.orders} orders</span>
                        <span className="font-medium">RSD {(c.revenue / 1000).toFixed(0)}k</span>
                      </div>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Loyalty Engagement */}
      {visible.loyalty && (
        <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Loyalty Engagement</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {loyaltyMetrics.map((m) => (
              <div key={m.label} className="p-4 rounded-lg bg-gray-50 flex items-start gap-3">
                <span className="flex-shrink-0 mt-0.5">{m.icon}</span>
                <div>
                  <div className="text-xl font-bold">{m.value}</div>
                  <div className="text-sm font-medium text-[var(--color-text-muted)]">{m.label}</div>
                  <div className="text-xs text-[var(--color-primary)] mt-1">{m.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tier Distribution + Spin Wheel Stats */}
      {(visible.tiers || visible.spinWheel) && (
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {visible.tiers && (
            <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
              <h2 className="text-lg font-semibold mb-4">Tier Distribution</h2>
              <div className="flex h-8 rounded-full overflow-hidden mb-4">
                {tierDistribution.map((t) => (
                  <div key={t.tier} className={`${t.color} transition-all`} style={{ width: `${t.pct}%` }} />
                ))}
              </div>
              <div className="space-y-2">
                {tierDistribution.map((t) => (
                  <div key={t.tier} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${t.color}`} />
                      <span className="font-medium">{t.tier}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>{t.count} members</span>
                      <span className="text-[var(--color-text-muted)]">{t.pct}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {visible.spinWheel && (
            <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
              <h2 className="text-lg font-semibold mb-4">Spin Wheel Results — This Month</h2>
              <div className="space-y-3">
                {spinWheelStats.map((s) => (
                  <div key={s.prize}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="font-medium">{s.prize}</span>
                      <span>{s.count}x ({s.pct}%)</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${s.color}`} style={{ width: `${s.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
                {spinWheelStats.reduce((s, p) => s + p.count, 0).toLocaleString()} total spins this month
              </div>
            </div>
          )}
        </div>
      )}

      {/* Subscriptions */}
      {visible.subscriptions && (
        <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Subscription Plans Performance</h2>
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-[var(--color-text-muted)] border-b border-[var(--color-border)]">
                <th className="pb-3">Plan</th>
                <th className="pb-3">Subscribers</th>
                <th className="pb-3">Monthly Revenue</th>
                <th className="pb-3">Churn Rate</th>
                <th className="pb-3">Avg Tenure</th>
              </tr>
            </thead>
            <tbody>
              {subscriptionStats.map((s) => (
                <tr key={s.plan} className="border-b border-[var(--color-border)] last:border-0">
                  <td className="py-3 text-sm font-medium">{s.plan}</td>
                  <td className="py-3 text-sm">{s.subs}</td>
                  <td className="py-3 text-sm font-medium">{s.revenue}</td>
                  <td className="py-3 text-sm text-red-500">{s.churn}</td>
                  <td className="py-3 text-sm">{s.avgMonths} months</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[var(--color-border)]">
                <td className="py-3 text-sm font-bold">Total</td>
                <td className="py-3 text-sm font-bold">{subscriptionStats.reduce((s, p) => s + p.subs, 0)}</td>
                <td className="py-3 text-sm font-bold">€{(19 * 89 + 29 * 142 + 49 * 34).toLocaleString()}/mo</td>
                <td className="py-3 text-sm font-bold text-red-500">2.6% avg</td>
                <td className="py-3 text-sm font-bold">5.4 months</td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      {/* Top Items + Recent Activity */}
      {(visible.topItems || visible.activity) && (
        <div className="grid lg:grid-cols-2 gap-6">
          {visible.topItems && (
            <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
              <h2 className="text-lg font-semibold mb-4">Top Selling Items — This Month</h2>
              <div className="space-y-2">
                {topItems.map((item, i) => (
                  <div key={item.name} className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs flex items-center justify-center font-bold">{i + 1}</span>
                      <div>
                        <div className="text-sm font-medium">{item.name}</div>
                        <div className="text-xs text-[var(--color-text-muted)]">{item.sold} sold</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{item.revenue}</div>
                      <div className={`text-xs ${item.up ? "text-green-600" : "text-red-500"}`}>{item.trend}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {visible.activity && (
            <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
              <h2 className="text-lg font-semibold mb-4">Recent Loyalty Activity</h2>
              <div className="space-y-3">
                {recentActivity.map((a, i) => (
                  <div key={i} className="flex items-start gap-3 py-2 border-b border-[var(--color-border)] last:border-0">
                    <span className="flex-shrink-0 mt-0.5">{activityIcons[a.type]}</span>
                    <div className="flex-1">
                      <div className="text-sm">{a.event}</div>
                      <div className="text-xs text-[var(--color-text-muted)]">{a.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
