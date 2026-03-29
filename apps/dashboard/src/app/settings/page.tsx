export default function SettingsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-[var(--color-text-muted)] text-sm mt-1">Manage your cafe profile and app configuration.</p>
      </div>

      {/* Cafe Profile */}
      <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Cafe Profile</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-1">Cafe Name</label>
            <div className="px-3 py-2 rounded-lg border border-[var(--color-border)] text-sm bg-gray-50">CVET</div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Tagline</label>
            <div className="px-3 py-2 rounded-lg border border-[var(--color-border)] text-sm bg-gray-50">Your Daily Dose of Comfort</div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <div className="px-3 py-2 rounded-lg border border-[var(--color-border)] text-sm bg-gray-50">Nodilova 1, Belgrade 11000</div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <div className="px-3 py-2 rounded-lg border border-[var(--color-border)] text-sm bg-gray-50">+381 61 113 4967</div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Cuisine Type</label>
            <div className="px-3 py-2 rounded-lg border border-[var(--color-border)] text-sm bg-gray-50">Cafe · Coffee & Tea · Dessert</div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Delivery Radius</label>
            <div className="px-3 py-2 rounded-lg border border-[var(--color-border)] text-sm bg-gray-50">3 km</div>
          </div>
        </div>
      </div>

      {/* Business Hours */}
      <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Business Hours</h2>
        <div className="space-y-3">
          {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
            <div key={day} className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0">
              <span className="text-sm font-medium w-28">{day}</span>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg border border-[var(--color-border)] text-sm bg-gray-50">09:00</span>
                <span className="text-[var(--color-text-muted)]">—</span>
                <span className="px-3 py-1 rounded-lg border border-[var(--color-border)] text-sm bg-gray-50">20:00</span>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">Open</span>
            </div>
          ))}
        </div>
      </div>

      {/* Deals */}
      <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Active Deals</h2>
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-[var(--color-border)] flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">RSD 400 off on orders over RSD 1,000</div>
              <div className="text-xs text-[var(--color-text-muted)]">Available to all customers</div>
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">Active</span>
          </div>
          <div className="p-4 rounded-lg border border-[var(--color-border)] flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Free delivery for 14 days</div>
              <div className="text-xs text-[var(--color-text-muted)]">New customer promotion</div>
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">Active</span>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-[var(--color-surface)] rounded-xl border border-red-200 p-6">
        <h2 className="text-lg font-semibold mb-4 text-red-600">Danger Zone</h2>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">Pause Ordering</div>
            <div className="text-xs text-[var(--color-text-muted)]">Temporarily stop accepting new orders</div>
          </div>
          <button className="px-4 py-2 text-sm border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition">Pause</button>
        </div>
      </div>
    </div>
  );
}
