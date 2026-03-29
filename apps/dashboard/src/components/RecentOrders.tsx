const orders = [
  { id: "#0421", customer: "Marko Nikolić", items: 3, total: "RSD 1,163", time: "2 min ago" },
  { id: "#0420", customer: "Ana Jovanović", items: 1, total: "RSD 575", time: "8 min ago" },
  { id: "#0419", customer: "Stefan Petrović", items: 4, total: "RSD 1,838", time: "15 min ago" },
  { id: "#0418", customer: "Jelena Đorđević", items: 2, total: "RSD 700", time: "22 min ago" },
  { id: "#0417", customer: "Nikola Ilić", items: 3, total: "RSD 1,288", time: "31 min ago" },
];

export function RecentOrders() {
  return (
    <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6">
      <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0">
            <div>
              <div className="text-sm font-medium">{order.customer}</div>
              <div className="text-xs text-[var(--color-text-muted)]">{order.id} · {order.items} items</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium">{order.total}</div>
              <div className="text-xs text-[var(--color-text-muted)]">{order.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
