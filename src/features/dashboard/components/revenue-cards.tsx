import { DollarSign, Package, Receipt, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import type { RevenueMetrics } from "../lib/compute-metrics";

export function RevenueCards({ metrics }: { metrics: RevenueMetrics }) {
  const cards = [
    {
      label: "Total revenue",
      value: formatPrice(metrics.totalRevenue),
      icon: DollarSign,
    },
    {
      label: "Total orders",
      value: metrics.totalOrders.toLocaleString(),
      icon: Receipt,
    },
    {
      label: "Average order value",
      value: formatPrice(metrics.averageOrderValue),
      icon: TrendingUp,
    },
    {
      label: "Units sold",
      value: metrics.totalUnitsSold.toLocaleString(),
      icon: Package,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label}>
          <CardHeader className="flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              {card.label}
            </CardTitle>
            <card.icon className="text-muted-foreground size-4" aria-hidden="true" />
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-2xl font-semibold">{card.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
