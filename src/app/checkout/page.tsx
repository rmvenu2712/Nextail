"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { CheckoutForm } from "@/features/checkout/components/checkout-form";
import { useCartStore } from "@/store/cart-store";
import { useMounted } from "@/hooks/use-mounted";

// Client component: the multi-step form is entirely interactive, driven by
// client-only cart state, with no data for the server to render up front.
export default function CheckoutPage() {
  const mounted = useMounted();
  const router = useRouter();
  const itemCount = useCartStore((state) => state.items.length);
  // Set synchronously from the form, before clearCart(), so this render and
  // the effect below both see it. A React state update would still be pending
  // when Zustand notifies this component.
  const orderPlaced = useRef(false);

  useEffect(() => {
    if (mounted && itemCount === 0 && !orderPlaced.current) {
      router.replace("/cart");
    }
  }, [mounted, itemCount, router]);

  if (!mounted || (itemCount === 0 && !orderPlaced.current)) {
    return null;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-center text-2xl font-semibold tracking-tight">Checkout</h1>
      <CheckoutForm
        onOrderPlaced={() => {
          orderPlaced.current = true;
        }}
      />
    </div>
  );
}
