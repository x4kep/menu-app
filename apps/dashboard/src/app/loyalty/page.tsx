"use client";

import { Star, Coffee, Flame, RotateCw, Trophy, Ticket, Package, type LucideIcon } from "lucide-react";

const programs: { id: string; name: string; type: string; active: boolean; members: number; reward: string; icon: LucideIcon }[] = [
  { id: "1", name: "CVET Points", type: "points", active: true, members: 1636, reward: "10 pts per coffee, 15 pts specialty, 8 pts food. Redeem at 100/250/500/1000 pts", icon: Star },
  { id: "2", name: "Stamp Card", type: "stamps", active: true, members: 1420, reward: "Buy 10 coffees, get 1 FREE. Auto-tracked via QR scan", icon: Coffee },
  { id: "3", name: "Daily Streaks", type: "streaks", active: true, members: 892, reward: "Day 2: +10pts, Day 3: +25pts, Day 7: +75pts, Day 14: +150pts, Day 30: Free drink", icon: Flame },
  { id: "4", name: "Spin Wheel", type: "spin", active: true, members: 1205, reward: "Daily spin: Free coffee, -20%, Mug, +50pts, Spin Again, -10%. Resets midnight", icon: RotateCw },
  { id: "5", name: "Tier Rewards", type: "tier", active: true, members: 1636, reward: "Bronze (100pts): Espreso free · Silver (250pts): Large coffee · Gold (500pts): Drink+pastry · VIP (1000pts): Mug+discounts", icon: Trophy },
  { id: "6", name: "Referral Program", type: "referral", active: true, members: 324, reward: "Referrer: +100pts +3 spins. Friend: Free coffee on signup. Bonus at friend's 5th purchase", icon: Ticket },
];

const tierStats = [
  { tier: "Bronze", range: "0–99 pts", members: 486, percent: 30, color: "bg-amber-700", reward: "Free espreso" },
  { tier: "Silver", range: "100–249 pts", members: 572, percent: 35, color: "bg-gray-400", reward: "Free large coffee" },
  { tier: "Gold", range: "250–499 pts", members: 398, percent: 24, color: "bg-yellow-500", reward: "Drink + pastry" },
  { tier: "VIP", range: "500+ pts", members: 180, percent: 11, color: "bg-purple-600", reward: "Branded mug + discounts" },
];

const streakStats = [
  { milestone: "Day 2", bonus: "+10 pts", active: 342 },
  { milestone: "Day 3", bonus: "+25 pts", active: 218 },
  { milestone: "Day 7", bonus: "+75 pts", active: 94 },
  { milestone: "Day 14", bonus: "+150 pts", active: 41 },
  { milestone: "Day 30", bonus: "Free drink", active: 12 },
];

const spinPrizes = [
  { prize: "Free Coffee", probability: "5%", claimed: 48, color: "text-amber-700" },
  { prize: "-20% Off", probability: "15%", claimed: 156, color: "text-orange-600" },
  { prize: "Free Mug", probability: "3%", claimed: 28, color: "text-green-700" },
  { prize: "+50 Points", probability: "25%", claimed: 312, color: "text-blue-600" },
  { prize: "Spin Again", probability: "20%", claimed: 245, color: "text-purple-600" },
  { prize: "-10% Off", probability: "32%", claimed: 398, color: "text-red-600" },
];

const subscriptions = [
  { plan: "Starter", price: "€19/mo", subscribers: 89, features: "15 coffees, +10% pts, priority queue", revenue: "€1,691" },
  { plan: "Daily", price: "€29/mo", subscribers: 142, features: "1 coffee/day, +20% pts, 2 spins/day", revenue: "€4,118" },
  { plan: "VIP", price: "€49/mo", subscribers: 34, features: "Unlimited filter, 2 specialty/week, +35% pts", revenue: "€1,666" },
];

export default function LoyaltyPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Loyalty Programs</h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">Manage points, streaks, spin wheel, stamps, and referrals.</p>
        </div>
      </div>

      {/* Program Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {programs.map((prog) => (
          <div key={prog.id} className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-5">
            <div className="flex items-center justify-between mb-3">
              <prog.icon className="w-6 h-6" />
              <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">Active</span>
            </div>
            <h3 className="text-base font-semibold mb-1">{prog.name}</h3>
            <p className="text-xs text-[var(--color-text-muted)] mb-3 leading-relaxed">{prog.reward}</p>
            <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)]">
              <span className="text-sm text-[var(--color-text-muted)]">{prog.members.toLocaleString()} members</span>
              <button className="text-sm text-[var(--color-primary)] hover:underline">Configure</button>
            </div>
          </div>
        ))}
      </div>

      {/* Tier Distribution */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
          <h2 className="text-lg font-semibold mb-4">Tier Distribution</h2>
          <div className="space-y-4">
            {tierStats.map((t) => (
              <div key={t.tier}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{t.tier}</span>
                    <span className="text-xs text-[var(--color-text-muted)]">({t.range})</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[var(--color-text-muted)]">{t.reward}</span>
                    <span className="font-medium">{t.members}</span>
                  </div>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${t.color}`} style={{ width: `${t.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
            Total: {tierStats.reduce((s, t) => s + t.members, 0).toLocaleString()} members across all tiers
          </div>
        </div>

        {/* Active Streaks */}
        <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><Flame className="w-5 h-5" /> Active Streaks</h2>
          <div className="space-y-3">
            {streakStats.map((s) => (
              <div key={s.milestone} className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0">
                <div>
                  <div className="text-sm font-medium">{s.milestone}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">Bonus: {s.bonus}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold">{s.active}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">active users</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
            {streakStats.reduce((s, t) => s + t.active, 0)} customers on active streaks right now
          </div>
        </div>
      </div>

      {/* Spin Wheel Stats + Subscriptions */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Spin Wheel */}
        <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><RotateCw className="w-5 h-5" /> Spin Wheel — This Month</h2>
          <div className="space-y-3">
            {spinPrizes.map((p) => (
              <div key={p.prize} className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0">
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-semibold ${p.color}`}>{p.prize}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-[var(--color-text-muted)]">{p.probability}</span>
                  <span className="font-medium w-12 text-right">{p.claimed}x</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
            {spinPrizes.reduce((s, p) => s + p.claimed, 0).toLocaleString()} total spins this month
          </div>
        </div>

        {/* Subscriptions */}
        <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><Package className="w-5 h-5" /> Subscription Plans</h2>
          <div className="space-y-4">
            {subscriptions.map((sub) => (
              <div key={sub.plan} className="p-4 rounded-lg border border-[var(--color-border)]">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-semibold">{sub.plan}</span>
                    <span className="text-sm text-[var(--color-text-muted)] ml-2">{sub.price}</span>
                  </div>
                  <span className="text-sm font-bold text-[var(--color-primary)]">{sub.revenue}/mo</span>
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mb-2">{sub.features}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-[var(--color-primary)]" style={{ width: `${(sub.subscribers / 265) * 100}%` }} />
                  </div>
                  <span className="text-xs font-medium">{sub.subscribers} subs</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--color-border)] flex justify-between text-sm">
            <span className="text-[var(--color-text-muted)]">{subscriptions.reduce((s, p) => s + p.subscribers, 0)} total subscribers</span>
            <span className="font-semibold">€{(19 * 89 + 29 * 142 + 49 * 34).toLocaleString()}/mo revenue</span>
          </div>
        </div>
      </div>
    </div>
  );
}
