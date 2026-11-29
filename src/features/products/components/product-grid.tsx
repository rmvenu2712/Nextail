import { PackageSearch } from "lucide-react";
import { ProductCard } from "./product-card";
import type { Product } from "@/types";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <PackageSearch className="text-muted-foreground size-10" aria-hidden="true" />
        <h2 className="text-lg font-medium">No products found</h2>
        <p className="text-muted-foreground max-w-sm text-sm">
          Try adjusting your search or filters to find what you&apos;re looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product, index) => (
        <div
          key={product.id}
          style={{
            animation: "fade-in-up 0.3s ease-out backwards",
            animationDelay: `${Math.min(index, 8) * 40}ms`,
          }}
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
