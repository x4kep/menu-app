const popularItems = [
  { name: "Late S", orders: 284, revenue: "RSD 99,400" },
  { name: "Kapučino M", orders: 196, revenue: "RSD 88,200" },
  { name: "Late slana karamela M", orders: 142, revenue: "RSD 81,650" },
  { name: "Mafin sa borovnicom", orders: 118, revenue: "RSD 41,300" },
  { name: "Sirniki (3 kom)", orders: 95, revenue: "RSD 70,110" },
];

export function PopularItems() {
  return (
    <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
      <h2 className="text-lg font-semibold mb-4">Popular Items</h2>
      <div className="space-y-3">
        {popularItems.map((item, i) => (
          <div key={item.name} className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs flex items-center justify-center font-bold">
                {i + 1}
              </span>
              <div>
                <div className="text-sm font-medium">{item.name}</div>
                <div className="text-xs text-[var(--color-text-muted)]">{item.orders} orders</div>
              </div>
            </div>
            <div className="text-sm font-medium">{item.revenue}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
