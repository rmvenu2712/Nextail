"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { Category, SortField } from "@/types";

const SORT_OPTIONS: { value: `${SortField}-${"asc" | "desc"}`; label: string }[] = [
  { value: "title-asc", label: "Name: A to Z" },
  { value: "title-desc", label: "Name: Z to A" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Rating: High to Low" },
];

export function FilterBar({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  function updateParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  }

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    updateParams({ q: query.trim() || null });
  }

  const currentSort = searchParams.get("sortBy")
    ? `${searchParams.get("sortBy")}-${searchParams.get("order") ?? "asc"}`
    : "";

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <form onSubmit={handleSearchSubmit} className="flex max-w-sm flex-1 items-end gap-2">
        <div className="flex-1">
          <Label htmlFor="product-search" className="sr-only">
            Search products
          </Label>
          <Input
            id="product-search"
            type="search"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button type="submit" size="icon" aria-label="Search">
          <Search aria-hidden="true" />
        </Button>
      </form>

      <div className="flex flex-wrap items-end gap-3">
        <div>
          <Label htmlFor="category-filter" className="text-muted-foreground mb-1.5 block text-xs">
            Category
          </Label>
          <select
            id="category-filter"
            value={searchParams.get("category") ?? "all"}
            onChange={(e) =>
              updateParams({ category: e.target.value === "all" ? null : e.target.value })
            }
            className="border-input bg-background focus-visible:ring-ring h-10 rounded-xl border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="sort-select" className="text-muted-foreground mb-1.5 block text-xs">
            Sort by
          </Label>
          <select
            id="sort-select"
            value={currentSort}
            onChange={(e) => {
              const [sortBy, order] = e.target.value.split("-");
              updateParams({ sortBy: sortBy || null, order: order || null });
            }}
            className="border-input bg-background focus-visible:ring-ring h-10 rounded-xl border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
          >
            <option value="">Relevance</option>
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
