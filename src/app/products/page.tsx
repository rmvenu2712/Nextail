import type { Metadata } from "next";
import { getCategories, getProducts } from "@/lib/api";
import { FilterBar } from "@/features/products/components/filter-bar";
import { ProductGrid } from "@/features/products/components/product-grid";
import { Pagination } from "@/features/products/components/pagination";
import type { SortDirection, SortField } from "@/types";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse, search, and filter the full ShopPulse catalog.",
};

const PAGE_SIZE = 12;

interface ProductsPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sortBy?: string;
    order?: string;
    page?: string;
  }>;
}

// SSR: results depend entirely on the request's URL search params (query,
// filter, sort, page), so this route is rendered fresh on every request —
// there's nothing meaningful to cache or pre-build ahead of time.
export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);

  const [{ products, total }, categories] = await Promise.all([
    getProducts(
      {
        q: params.q,
        category: params.category,
        sortBy: params.sortBy as SortField | undefined,
        order: params.order as SortDirection | undefined,
        page,
        limit: PAGE_SIZE,
      },
      false,
    ),
    getCategories(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Products</h1>
      <FilterBar categories={categories} />
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
      <Pagination currentPage={page} totalPages={totalPages} searchParams={params} />
    </div>
  );
}
