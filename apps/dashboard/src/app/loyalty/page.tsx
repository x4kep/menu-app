"use client";
import { useState } from "react";

type LoyaltyProgram = {
  id: string;
  name: string;
  type: "points" | "stamps" | "tier";
  active: boolean;
  members: number;
  reward: string;
};

const programs: LoyaltyProgram[] = [
  { id: "1", name: "Coffee Stamps", type: "stamps", active: true, members: 342, reward: "Free coffee after 10 stamps" },
  { id: "2", name: "Dining Points", type: "points", active: true, members: 1205, reward: "1 point per $1 spent, 100 points = $10 off" },
  { id: "3", name: "VIP Tiers", type: "tier", active: false, members: 89, reward: "Bronze, Silver, Gold — increasing discounts" },
];

export default function LoyaltyPage() {
  const [progs] = useState(programs);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Loyalty Programs</h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">Create and manage reward programs for your customers.</p>
        </div>
        <button className="px-4 py-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white rounded-lg text-sm font-medium transition">
          + New Program
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {progs.map((prog) => (
          <div key={prog.id} className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
            <div className="flex items-center justify-between mb-4">
              <span className={`text-xs px-2 py-1 rounded-full ${
                prog.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
              }`}>
                {prog.active ? "Active" : "Inactive"}
              </span>
              <span className="text-xs text-[var(--color-text-muted)] uppercase">{prog.type}</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">{prog.name}</h3>
            <p className="text-sm text-[var(--color-text-muted)] mb-4">{prog.reward}</p>
            <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
              <span className="text-sm text-[var(--color-text-muted)]">{prog.members.toLocaleString()} members</span>
              <button className="text-sm text-[var(--color-primary)] hover:underline">Manage</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
