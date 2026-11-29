"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Loader2, Package, Search } from "lucide-react";
import { useUIStore } from "@/store/ui-store";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export function CommandPalette() {
  const isOpen = useUIStore((state) => state.isSearchOpen);
  const closeSearch = useUIStore((state) => state.closeSearch);
  const toggleSearch = useUIStore((state) => state.toggleSearch);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggleSearch();
      }
      if (e.key === "Escape") {
        closeSearch();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [toggleSearch, closeSearch]);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setResults([]);
      return;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);

    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&limit=6`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setResults(data.products ?? []);
      } catch {
        // request aborted or network error — safe to ignore, UI just shows no results
      } finally {
        setIsLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query]);

  const router = useRouter();

  if (!isOpen) return null;

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- mouse-only convenience to dismiss; keyboard users close with Escape (handled above)
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-[15vh]"
      onClick={closeSearch}
    >
      <Command
        shouldFilter={false}
        className="border-border bg-popover w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        label="Product search"
      >
        <div className="border-border flex items-center gap-2 border-b px-4">
          <Search className="text-muted-foreground size-4 shrink-0" aria-hidden="true" />
          <Command.Input
            // eslint-disable-next-line jsx-a11y/no-autofocus -- palette only mounts after an explicit Ctrl+K/click, so moving focus to the input is expected (standard command-palette UX)
            autoFocus
            value={query}
            onValueChange={setQuery}
            placeholder="Search products..."
            aria-label="Search products"
            className="placeholder:text-muted-foreground h-12 w-full bg-transparent text-sm outline-none"
          />
          {isLoading && (
            <Loader2 className="text-muted-foreground size-4 animate-spin" aria-hidden="true" />
          )}
        </div>
        <Command.List className="max-h-80 overflow-y-auto p-2">
          {!isLoading && query.trim() && results.length === 0 && (
            <Command.Empty className="text-muted-foreground px-3 py-6 text-center text-sm">
              No products found for &ldquo;{query}&rdquo;.
            </Command.Empty>
          )}
          {results.map((product) => (
            <Command.Item
              key={product.id}
              value={String(product.id)}
              onSelect={() => {
                closeSearch();
                router.push(`/products/${product.id}`);
              }}
              className="data-[selected=true]:bg-accent flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm"
            >
              <Package className="text-muted-foreground size-4 shrink-0" aria-hidden="true" />
              <span className="flex-1 truncate">{product.title}</span>
              <span className="text-muted-foreground">{formatPrice(product.price)}</span>
            </Command.Item>
          ))}
        </Command.List>
      </Command>
    </div>
  );
}
