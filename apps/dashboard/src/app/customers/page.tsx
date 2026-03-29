"use client";
import { useState } from "react";
import { Flame } from "lucide-react";

const customers = [
  { id: "1", name: "Marko Nikolić", email: "marko.n@gmail.com", tier: "VIP", points: 1240, visits: 128, streak: 14, spend: "RSD 89,200", joined: "Jun 2024", stamp: 7 },
  { id: "2", name: "Ana Jovanović", email: "ana.jov@gmail.com", tier: "Gold", points: 680, visits: 84, streak: 7, spend: "RSD 62,400", joined: "Aug 2024", stamp: 4 },
  { id: "3", name: "Stefan Petrović", email: "stefan.p@yahoo.com", tier: "Gold", points: 520, visits: 67, streak: 3, spend: "RSD 48,750", joined: "Sep 2024", stamp: 9 },
  { id: "4", name: "Jelena Đorđević", email: "jelena.dj@gmail.com", tier: "Silver", points: 340, visits: 42, streak: 5, spend: "RSD 31,200", joined: "Nov 2024", stamp: 2 },
  { id: "5", name: "Nikola Ilić", email: "nikola.i@hotmail.com", tier: "Silver", points: 280, visits: 38, streak: 0, spend: "RSD 26,800", joined: "Dec 2024", stamp: 6 },
  { id: "6", name: "Milica Stojanović", email: "milica.s@gmail.com", tier: "Silver", points: 195, visits: 29, streak: 2, spend: "RSD 21,450", joined: "Jan 2025", stamp: 3 },
  { id: "7", name: "Luka Popović", email: "luka.pop@gmail.com", tier: "Bronze", points: 85, visits: 14, streak: 0, spend: "RSD 9,800", joined: "Feb 2025", stamp: 8 },
  { id: "8", name: "Sara Marković", email: "sara.m@gmail.com", tier: "Bronze", points: 62, visits: 9, streak: 1, spend: "RSD 6,200", joined: "Mar 2025", stamp: 1 },
  { id: "9", name: "Đorđe Pavlović", email: "djordje.p@gmail.com", tier: "VIP", points: 2100, visits: 215, streak: 30, spend: "RSD 148,600", joined: "Mar 2024", stamp: 10 },
  { id: "10", name: "Teodora Vasić", email: "tea.v@gmail.com", tier: "Gold", points: 445, visits: 56, streak: 4, spend: "RSD 42,300", joined: "Oct 2024", stamp: 5 },
];

const tierColors: Record<string, string> = {
  Bronze: "bg-amber-100 text-amber-800",
  Silver: "bg-gray-100 text-gray-700",
  Gold: "bg-yellow-100 text-yellow-800",
  VIP: "bg-purple-100 text-purple-800",
};

export default function CustomersPage() {
  const [filter, setFilter] = useState("All");
  const tiers = ["All", "VIP", "Gold", "Silver", "Bronze"];
  const filtered = filter === "All" ? customers : customers.filter((c) => c.tier === filter);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Customers</h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">{customers.length} loyalty members · {customers.filter((c) => c.streak > 0).length} on active streaks</p>
        </div>
        <button className="px-4 py-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white rounded-lg text-sm font-medium transition">
          Export CSV
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Members", value: "1,636" },
          { label: "Active Streaks", value: "707" },
          { label: "Avg Points", value: "412" },
          { label: "Subscribers", value: "265" },
        ].map((s) => (
          <div key={s.label} className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-4 text-center">
            <div className="text-xl font-bold">{s.value}</div>
            <div className="text-xs text-[var(--color-text-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tier Filter */}
      <div className="flex gap-2 mb-6">
        {tiers.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-3 py-1.5 rounded-full text-sm transition ${
              filter === t
                ? "bg-[var(--color-primary)] text-white"
                : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Customer Table */}
      <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-left text-sm text-[var(--color-text-muted)]">
              <th className="p-4">Customer</th>
              <th className="p-4">Tier</th>
              <th className="p-4">Points</th>
              <th className="p-4">Visits</th>
              <th className="p-4">Streak</th>
              <th className="p-4">Stamps</th>
              <th className="p-4">Total Spend</th>
              <th className="p-4">Joined</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-b border-[var(--color-border)] last:border-0 hover:bg-gray-50 transition">
                <td className="p-4">
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">{c.email}</div>
                </td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${tierColors[c.tier]}`}>{c.tier}</span>
                </td>
                <td className="p-4 text-sm font-medium">{c.points.toLocaleString()}</td>
                <td className="p-4 text-sm">{c.visits}</td>
                <td className="p-4 text-sm">
                  {c.streak > 0 ? (
                    <span className="text-orange-600 font-medium flex items-center gap-1"><Flame size={14} /> {c.streak}d</span>
                  ) : (
                    <span className="text-[var(--color-text-muted)]">—</span>
                  )}
                </td>
                <td className="p-4 text-sm">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={i} className={`w-2 h-2 rounded-full ${i < c.stamp ? "bg-[var(--color-primary)]" : "bg-gray-200"}`} />
                    ))}
                  </div>
                </td>
                <td className="p-4 text-sm font-medium">{c.spend}</td>
                <td className="p-4 text-sm text-[var(--color-text-muted)]">{c.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
