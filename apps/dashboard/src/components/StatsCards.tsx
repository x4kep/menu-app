const stats = [
  { label: "Total Orders", value: "1,284", change: "+12%", up: true },
  { label: "Revenue", value: "RSD 824,500", change: "+8%", up: true },
  { label: "Active Loyalty Members", value: "1,636", change: "+24%", up: true },
  { label: "Avg Order Value", value: "RSD 642", change: "-2%", up: false },
];

export function StatsCards() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-5">
          <div className="text-sm text-[var(--color-text-muted)] mb-1">{stat.label}</div>
          <div className="text-2xl font-bold">{stat.value}</div>
          <div className={`text-xs mt-1 ${stat.up ? "text-green-600" : "text-red-500"}`}>
            {stat.change} from last month
          </div>
        </div>
      ))}
    </div>
  );
}
