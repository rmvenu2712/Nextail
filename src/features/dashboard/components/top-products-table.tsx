"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { TopProduct } from "../lib/compute-metrics";

type SortKey = "title" | "unitsSold" | "revenue";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "title", label: "Product" },
  { key: "unitsSold", label: "Units sold" },
  { key: "revenue", label: "Revenue" },
];

export function TopProductsTable({ products }: { products: TopProduct[] }) {
  const [sortKey, setSortKey] = useState<SortKey>("revenue");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const sorted = useMemo(() => {
    const copy = [...products];
    copy.sort((a, b) => {
      const comparison =
        typeof a[sortKey] === "string"
          ? String(a[sortKey]).localeCompare(String(b[sortKey]))
          : Number(a[sortKey]) - Number(b[sortKey]);
      return sortDirection === "asc" ? comparison : -comparison;
    });
    return copy;
  }, [products, sortKey, sortDirection]);

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("desc");
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top products</CardTitle>
      </CardHeader>
      <CardContent>
        <table className="w-full text-sm">
          <caption className="sr-only">Top products by revenue, sortable by column</caption>
          <thead>
            <tr className="border-border text-muted-foreground border-b text-left">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className="pb-2 font-medium"
                  aria-sort={
                    sortKey === column.key
                      ? sortDirection === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                >
                  <button
                    type="button"
                    onClick={() => handleSort(column.key)}
                    className={cn(
                      "focus-visible:ring-ring flex items-center gap-1 rounded-sm focus-visible:ring-2 focus-visible:outline-none",
                      column.key !== "title" && "ml-auto",
                    )}
                  >
                    {column.label}
                    {sortKey === column.key &&
                      (sortDirection === "asc" ? (
                        <ArrowUp className="size-3.5" aria-hidden="true" />
                      ) : (
                        <ArrowDown className="size-3.5" aria-hidden="true" />
                      ))}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((product) => (
              <tr key={product.id} className="border-border border-b last:border-b-0">
                <td className="flex items-center gap-3 py-3">
                  <span className="bg-muted relative size-10 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={product.thumbnail}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                  <span className="line-clamp-1">{product.title}</span>
                </td>
                <td className="py-3 text-right">{product.unitsSold.toLocaleString()}</td>
                <td className="py-3 text-right font-medium">{formatPrice(product.revenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
