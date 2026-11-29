import { getCategories, getFeaturedProducts } from "@/lib/api";
import { Hero } from "@/features/home/components/hero";
import { FeaturedProducts } from "@/features/home/components/featured-products";
import { CategoryGrid } from "@/features/home/components/category-grid";

// SSG + ISR: this page has no per-request data (no search params, no cookies),
// so it's rendered once at build time and revalidated in the background every
// 60s — visitors always get a cached, instant response while the catalog
// still drifts toward fresh data without a full redeploy.
export const revalidate = 60;

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(8),
    getCategories(),
  ]);

  return (
    <>
      <Hero />
      <FeaturedProducts products={featuredProducts} />
      <CategoryGrid categories={categories} />
    </>
  );
}
