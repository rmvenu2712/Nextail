"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { useCartStore, selectCartCount } from "@/store/cart-store";
import { useUIStore } from "@/store/ui-store";
import { useMounted } from "@/hooks/use-mounted";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const mounted = useMounted();
  const persistedCount = useCartStore(selectCartCount);
  const cartCount = mounted ? persistedCount : 0;
  const openSearch = useUIStore((state) => state.openSearch);

  return (
    <header className="border-border bg-background/80 sticky top-0 z-40 border-b backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="focus-visible:ring-ring rounded-md text-lg font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Shop<span className="text-primary">Pulse</span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-md text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Open search (Ctrl+K)"
            className="border-border bg-card text-muted-foreground hover:bg-accent focus-visible:ring-ring hidden items-center gap-2 rounded-full border px-3 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:flex"
          >
            <Search className="size-4" aria-hidden="true" />
            <span>Search</span>
            <kbd className="border-border bg-muted rounded border px-1.5 py-0.5 text-xs">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={openSearch}
            aria-label="Open search"
            className="border-border bg-card focus-visible:ring-ring inline-flex size-9 items-center justify-center rounded-full border focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:hidden"
          >
            <Search className="size-4" aria-hidden="true" />
          </button>

          <ThemeToggle />

          <Link
            href="/cart"
            aria-label={`Cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
            className="border-border bg-card hover:bg-accent focus-visible:ring-ring relative inline-flex size-9 items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <ShoppingCart className="size-4" aria-hidden="true" />
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="bg-primary text-primary-foreground absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full text-[10px] font-medium"
              >
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="border-border bg-card focus-visible:ring-ring inline-flex size-9 items-center justify-center rounded-full border focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none md:hidden"
          >
            {isOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div
          id="mobile-menu"
          className={cn("border-border border-t px-4 py-3 md:hidden", "bg-background")}
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-muted-foreground hover:bg-accent hover:text-foreground block rounded-md px-3 py-2 text-sm font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
