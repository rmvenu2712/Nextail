import type { Metadata } from "next";
import { getAllCarts } from "@/lib/api/carts";
import {
  computeDailyRevenueTrend,
  computeRevenueMetrics,
  computeTopProducts,
} from "@/features/dashboard/lib/compute-metrics";
import { RevenueCards } from "@/features/dashboard/components/revenue-cards";
import { SalesChart } from "@/features/dashboard/components/sales-chart";
import { TopProductsTable } from "@/features/dashboard/components/top-products-table";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Revenue and sales analytics for ShopPulse.",
};

// SSR: an admin analytics view should always reflect the latest order data,
// and there are no URL params to vary the cache on — so it's fetched fresh
// on every request rather than cached or statically built.
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { carts } = await getAllCarts(false);

  const metrics = computeRevenueMetrics(carts);
  const topProducts = computeTopProducts(carts, 5);
  const trend = computeDailyRevenueTrend(carts);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Dashboard</h1>
      <div className="flex flex-col gap-6">
        <RevenueCards metrics={metrics} />
        <SalesChart data={trend} />
        <TopProductsTable products={topProducts} />
      </div>
    </div>
  );
}
