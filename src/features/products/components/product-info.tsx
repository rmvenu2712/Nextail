"use client";

import { useState } from "react";
import { Minus, Plus, Star } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, getDiscountedPrice } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductInfo({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);

  const hasDiscount = product.discountPercentage > 0;
  const finalPrice = getDiscountedPrice(product.price, product.discountPercentage);
  const outOfStock = product.stock <= 0;

  function handleAddToCart() {
    addItem(
      {
        productId: product.id,
        title: product.title,
        price: finalPrice,
        thumbnail: product.thumbnail,
        stock: product.stock,
      },
      quantity,
    );
    toast.success(`Added ${quantity} × ${product.title} to cart`);
  }

  return (
    <div className="flex flex-col gap-4">
      <Badge variant="outline" className="text-muted-foreground w-fit capitalize">
        {product.category}
      </Badge>

      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{product.title}</h1>

      <div className="flex items-center gap-2 text-sm">
        <div className="flex items-center gap-1">
          <Star className="size-4 fill-current text-amber-500" aria-hidden="true" />
          <span aria-label={`Rated ${product.rating} out of 5`}>{product.rating.toFixed(1)}</span>
        </div>
        <span className="text-muted-foreground">·</span>
        <span className="text-muted-foreground">
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </span>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-semibold">{formatPrice(finalPrice)}</span>
        {hasDiscount && (
          <>
            <span className="text-muted-foreground text-lg line-through">
              {formatPrice(product.price)}
            </span>
            <Badge variant="destructive">-{Math.round(product.discountPercentage)}%</Badge>
          </>
        )}
      </div>

      <p className="text-muted-foreground">{product.description}</p>

      <div className="flex items-center gap-4 pt-2">
        <div
          className="border-border flex items-center rounded-xl border"
          role="group"
          aria-label="Quantity"
        >
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="focus-visible:ring-ring inline-flex size-10 items-center justify-center focus-visible:ring-2 focus-visible:outline-none disabled:opacity-40"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span aria-live="polite" className="w-10 text-center text-sm font-medium">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            disabled={quantity >= product.stock}
            aria-label="Increase quantity"
            className="focus-visible:ring-ring inline-flex size-10 items-center justify-center focus-visible:ring-2 focus-visible:outline-none disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>

        <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={outOfStock}>
          {outOfStock ? "Out of stock" : "Add to cart"}
        </Button>
      </div>

      <dl className="border-border mt-4 grid grid-cols-2 gap-4 border-t pt-4 text-sm">
        <div>
          <dt className="text-muted-foreground">Warranty</dt>
          <dd className="mt-1">{product.warrantyInformation}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Shipping</dt>
          <dd className="mt-1">{product.shippingInformation}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Returns</dt>
          <dd className="mt-1">{product.returnPolicy}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Brand</dt>
          <dd className="mt-1">{product.brand ?? "—"}</dd>
        </div>
      </dl>
    </div>
  );
}
