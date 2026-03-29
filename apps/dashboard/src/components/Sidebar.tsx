"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/", icon: "📊" },
  { label: "Menu", href: "/menu", icon: "📋" },
  { label: "Loyalty", href: "/loyalty", icon: "⭐" },
  { label: "Orders", href: "/orders", icon: "🛒" },
  { label: "Customers", href: "/customers", icon: "👥" },
  { label: "Analytics", href: "/analytics", icon: "📈" },
  { label: "Settings", href: "/settings", icon: "⚙️" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-[var(--color-sidebar)] text-white flex flex-col shrink-0">
      <div className="p-6 border-b border-white/10">
        <div className="text-lg font-bold text-[var(--color-primary)]">🍽️ MenuApp</div>
        <div className="text-xs text-white/50 mt-1">Restaurant Dashboard</div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                active
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-sm font-bold">
            JD
          </div>
          <div>
            <div className="text-sm font-medium">John Doe</div>
            <div className="text-xs text-white/50">Owner</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
