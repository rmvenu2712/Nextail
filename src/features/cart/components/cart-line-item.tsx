"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import type { CartLineItem as CartLineItemType } from "@/types";

export function CartLineItem({ item }: { item: CartLineItemType }) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <li className="border-border flex gap-4 border-b py-4 last:border-b-0">
      <Link
        href={`/products/${item.productId}`}
        className="bg-muted relative size-20 shrink-0 overflow-hidden rounded-xl"
      >
        <Image src={item.thumbnail} alt={item.title} fill sizes="80px" className="object-cover" />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/products/${item.productId}`}
            className="focus-visible:ring-ring line-clamp-2 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
          >
            {item.title}
          </Link>
          <button
            type="button"
            onClick={() => removeItem(item.productId)}
            aria-label={`Remove ${item.title} from cart`}
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring shrink-0 rounded-full p-1 focus-visible:ring-2 focus-visible:outline-none"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div
            className="border-border flex items-center rounded-lg border"
            role="group"
            aria-label={`Quantity for ${item.title}`}
          >
            <button
              type="button"
              onClick={() => setQuantity(item.productId, item.quantity - 1)}
              aria-label="Decrease quantity"
              className="focus-visible:ring-ring inline-flex size-8 items-center justify-center focus-visible:ring-2 focus-visible:outline-none"
            >
              <Minus className="size-3.5" aria-hidden="true" />
            </button>
            <span aria-live="polite" className="w-8 text-center text-sm font-medium">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(item.productId, item.quantity + 1)}
              disabled={item.quantity >= item.stock}
              aria-label="Increase quantity"
              className="focus-visible:ring-ring inline-flex size-8 items-center justify-center focus-visible:ring-2 focus-visible:outline-none disabled:opacity-40"
            >
              <Plus className="size-3.5" aria-hidden="true" />
            </button>
          </div>
          <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
        </div>
      </div>
    </li>
  );
}
