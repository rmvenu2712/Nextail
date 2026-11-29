import Link from "next/link";
import { Card } from "@/components/ui/card";
import type { Category } from "@/types";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  const featured = categories.slice(0, 8);

  if (featured.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight">Shop by category</h2>
        <p className="text-muted-foreground mt-1">Explore the full ShopPulse catalog</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {featured.map((category) => (
          <Link key={category.slug} href={`/products?category=${category.slug}`}>
            <Card className="hover:border-primary hover:bg-accent flex h-24 items-center justify-center p-4 text-center transition-colors focus-visible:outline-none">
              <span className="text-sm font-medium capitalize">{category.name}</span>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
