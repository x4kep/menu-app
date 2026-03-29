import { StatsCards } from "@/components/StatsCards";
import { RecentOrders } from "@/components/RecentOrders";
import { PopularItems } from "@/components/PopularItems";

export default function DashboardHome() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-[var(--color-text-muted)] text-sm mt-1">
          Welcome back! Here&apos;s what&apos;s happening today.
        </p>
      </div>
      <StatsCards />
      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <RecentOrders />
        <PopularItems />
      </div>
    </div>
  );
}
