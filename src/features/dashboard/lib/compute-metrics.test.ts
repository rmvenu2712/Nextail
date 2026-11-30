import {
  computeDailyRevenueTrend,
  computeRevenueMetrics,
  computeTopProducts,
} from "./compute-metrics";
import type { Cart } from "@/lib/api/carts";

function makeCart(overrides: Partial<Cart> = {}): Cart {
  return {
    id: 1,
    products: [],
    total: 0,
    discountedTotal: 0,
    userId: 1,
    totalProducts: 0,
    totalQuantity: 0,
    ...overrides,
  };
}

describe("computeRevenueMetrics", () => {
  it("returns zeros for no carts", () => {
    expect(computeRevenueMetrics([])).toEqual({
      totalRevenue: 0,
      totalOrders: 0,
      averageOrderValue: 0,
      totalUnitsSold: 0,
    });
  });

  it("sums revenue, orders, and units across carts", () => {
    const carts = [
      makeCart({ discountedTotal: 100, totalQuantity: 2 }),
      makeCart({ discountedTotal: 50, totalQuantity: 1 }),
    ];
    const metrics = computeRevenueMetrics(carts);
    expect(metrics.totalRevenue).toBe(150);
    expect(metrics.totalOrders).toBe(2);
    expect(metrics.totalUnitsSold).toBe(3);
    expect(metrics.averageOrderValue).toBe(75);
  });
});

describe("computeTopProducts", () => {
  it("aggregates units and revenue for the same product across carts", () => {
    const carts = [
      makeCart({
        products: [
          {
            id: 1,
            title: "Mascara",
            price: 10,
            quantity: 2,
            total: 20,
            discountPercentage: 0,
            discountedTotal: 20,
            thumbnail: "/a.png",
          },
        ],
      }),
      makeCart({
        products: [
          {
            id: 1,
            title: "Mascara",
            price: 10,
            quantity: 1,
            total: 10,
            discountPercentage: 0,
            discountedTotal: 10,
            thumbnail: "/a.png",
          },
        ],
      }),
    ];

    const result = computeTopProducts(carts);
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({ id: 1, unitsSold: 3, revenue: 30 });
  });

  it("sorts by revenue descending and respects the limit", () => {
    const carts = [
      makeCart({
        products: [
          {
            id: 1,
            title: "Low",
            price: 5,
            quantity: 1,
            total: 5,
            discountPercentage: 0,
            discountedTotal: 5,
            thumbnail: "/a.png",
          },
          {
            id: 2,
            title: "High",
            price: 50,
            quantity: 1,
            total: 50,
            discountPercentage: 0,
            discountedTotal: 50,
            thumbnail: "/b.png",
          },
        ],
      }),
    ];

    const result = computeTopProducts(carts, 1);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(2);
  });
});

describe("computeDailyRevenueTrend", () => {
  it("returns 7 days with zero revenue for no carts", () => {
    const result = computeDailyRevenueTrend([]);
    expect(result).toHaveLength(7);
    expect(result.every((point) => point.revenue === 0)).toBe(true);
  });

  it("buckets cart revenue deterministically by cart id", () => {
    const carts = [makeCart({ id: 7, discountedTotal: 42 })];
    const resultA = computeDailyRevenueTrend(carts);
    const resultB = computeDailyRevenueTrend(carts);
    expect(resultA).toEqual(resultB);
    expect(resultA.reduce((sum, p) => sum + p.revenue, 0)).toBe(42);
  });
});
