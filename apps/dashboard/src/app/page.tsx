import { StatsCards } from "@/components/StatsCards";
import { PopularItems } from "@/components/PopularItems";
import { Flame, RotateCw, Coffee, Ticket, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const loyaltySnapshot: { label: string; value: string; icon: LucideIcon; color: string }[] = [
  { label: "Active Streaks", value: "707", icon: Flame, color: "text-orange-500" },
  { label: "Spins Today", value: "387", icon: RotateCw, color: "text-purple-500" },
  { label: "Stamps Completed", value: "142", icon: Coffee, color: "text-amber-600" },
  { label: "Referrals (month)", value: "38", icon: Ticket, color: "text-blue-500" },
];

const topCustomers = [
  { name: "Đorđe Pavlović", tier: "VIP", streak: 30, pts: 2100 },
  { name: "Marko Nikolić", tier: "VIP", streak: 14, pts: 1240 },
  { name: "Ana Jovanović", tier: "Gold", streak: 7, pts: 680 },
  { name: "Stefan Petrović", tier: "Gold", streak: 3, pts: 520 },
  { name: "Teodora Vasić", tier: "Gold", streak: 4, pts: 445 },
];

const tierColors: Record<string, string> = {
  VIP: "bg-purple-100 text-purple-800",
  Gold: "bg-yellow-100 text-yellow-800",
  Silver: "bg-gray-100 text-gray-700",
  Bronze: "bg-amber-100 text-amber-800",
};

export default function DashboardHome() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-[var(--color-text-muted)] text-sm mt-1">
          CVET Cafe — Nodilova 1, Belgrade · Open 09:00–20:00
        </p>
      </div>
      <StatsCards />

      {/* Loyalty Snapshot */}
      <div className="grid sm:grid-cols-4 gap-4 mt-6">
        {loyaltySnapshot.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-4 flex items-center gap-3">
              <div className={`${item.color}`}>
                <Icon size={24} />
              </div>
              <div>
                <div className="text-lg font-bold">{item.value}</div>
                <div className="text-xs text-[var(--color-text-muted)]">{item.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <PopularItems />

      {/* Top Loyal Customers */}
      <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
        <h2 className="text-lg font-semibold mb-4">Top Loyal Customers</h2>
        <div className="space-y-3">
          {topCustomers.map((c, i) => (
            <div key={c.name} className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                <div>
                  <div className="text-sm font-medium">{c.name}</div>
                  <div className="text-xs text-[var(--color-text-muted)] flex items-center gap-1">
                    {c.streak > 0 ? (
                      <><Flame size={12} className="text-orange-500" /> {c.streak}-day streak</>
                    ) : (
                      "No active streak"
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">{c.pts.toLocaleString()} pts</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${tierColors[c.tier]}`}>{c.tier}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
