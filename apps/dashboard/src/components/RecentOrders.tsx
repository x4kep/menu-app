const orders = [
  { id: "#1284", customer: "Alice Smith", items: 3, total: "$42.97", time: "2 min ago" },
  { id: "#1283", customer: "Bob Johnson", items: 1, total: "$14.99", time: "8 min ago" },
  { id: "#1282", customer: "Carol White", items: 5, total: "$67.45", time: "15 min ago" },
  { id: "#1281", customer: "Dave Brown", items: 2, total: "$28.98", time: "22 min ago" },
  { id: "#1280", customer: "Eve Davis", items: 4, total: "$54.96", time: "31 min ago" },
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
