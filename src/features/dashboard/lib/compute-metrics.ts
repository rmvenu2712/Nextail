import type { Cart } from "@/lib/api/carts";

export interface RevenueMetrics {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  totalUnitsSold: number;
}

export interface TopProduct {
  id: number;
  title: string;
  thumbnail: string;
  unitsSold: number;
  revenue: number;
}

export interface DailyRevenuePoint {
  day: string;
  revenue: number;
}

export function computeRevenueMetrics(carts: Cart[]): RevenueMetrics {
  const totalRevenue = carts.reduce((sum, cart) => sum + cart.discountedTotal, 0);
  const totalOrders = carts.length;
  const totalUnitsSold = carts.reduce((sum, cart) => sum + cart.totalQuantity, 0);
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  return { totalRevenue, totalOrders, averageOrderValue, totalUnitsSold };
}

export function computeTopProducts(carts: Cart[], limit = 5): TopProduct[] {
  const byProduct = new Map<number, TopProduct>();

  for (const cart of carts) {
    for (const product of cart.products) {
      const existing = byProduct.get(product.id);
      if (existing) {
        existing.unitsSold += product.quantity;
        existing.revenue += product.discountedTotal;
      } else {
        byProduct.set(product.id, {
          id: product.id,
          title: product.title,
          thumbnail: product.thumbnail,
          unitsSold: product.quantity,
          revenue: product.discountedTotal,
        });
      }
    }
  }

  return Array.from(byProduct.values())
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit);
}

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/**
 * dummyjson carts carry no order date, so there's no real time series to
 * chart. This buckets each cart's revenue into one of the last 7 days by
 * cart id (deterministic, not random) purely to give the dashboard a
 * representative trend line for demo purposes.
 */
export function computeDailyRevenueTrend(carts: Cart[]): DailyRevenuePoint[] {
  const buckets = new Array(7).fill(0) as number[];

  for (const cart of carts) {
    const bucketIndex = cart.id % 7;
    buckets[bucketIndex] += cart.discountedTotal;
  }

  return DAY_LABELS.map((day, index) => ({
    day,
    revenue: Math.round(buckets[index]),
  }));
}
