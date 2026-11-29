import { apiFetch } from "./client";
import type { Category, Product, ProductListResponse, ProductQueryParams } from "@/types";

const DEFAULT_PAGE_SIZE = 12;

/**
 * SSG/ISR callers (revalidate: 60) vs. SSR search callers (revalidate: false,
 * always fresh) both flow through this one function — the call site decides
 * the caching strategy, the fetch layer stays dumb.
 */
export async function getProducts(
  params: ProductQueryParams = {},
  revalidate: number | false = 60,
): Promise<ProductListResponse> {
  const { q, category, sortBy, order, page = 1, limit = DEFAULT_PAGE_SIZE } = params;
  const skip = (page - 1) * limit;

  if (q) {
    return apiFetch<ProductListResponse>(
      `/products/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}${sortBy ? `&sortBy=${sortBy}&order=${order ?? "asc"}` : ""}`,
      { revalidate },
    );
  }

  if (category && category !== "all") {
    return apiFetch<ProductListResponse>(
      `/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}${sortBy ? `&sortBy=${sortBy}&order=${order ?? "asc"}` : ""}`,
      { revalidate },
    );
  }

  const sortParams = sortBy ? `&sortBy=${sortBy}&order=${order ?? "asc"}` : "";
  return apiFetch<ProductListResponse>(`/products?limit=${limit}&skip=${skip}${sortParams}`, {
    revalidate,
  });
}

export async function getProductById(
  id: number,
  revalidate: number | false = 60,
): Promise<Product> {
  return apiFetch<Product>(`/products/${id}`, { revalidate });
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const { products } = await apiFetch<ProductListResponse>(
    `/products?limit=${limit}&sortBy=rating&order=desc`,
    { revalidate: 60 },
  );
  return products;
}

export async function getAllProductIds(): Promise<number[]> {
  const { products } = await apiFetch<ProductListResponse>(`/products?limit=0&select=id`, {
    revalidate: 3600,
  });
  return products.map((p) => p.id);
}

export async function getCategories(): Promise<Category[]> {
  return apiFetch<Category[]>(`/products/categories`, { revalidate: 3600 });
}
