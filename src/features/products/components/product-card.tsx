"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, getDiscountedPrice } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const hasDiscount = product.discountPercentage > 0;
  const finalPrice = getDiscountedPrice(product.price, product.discountPercentage);
  const outOfStock = product.stock <= 0;

  function handleAddToCart() {
    addItem({
      productId: product.id,
      title: product.title,
      price: finalPrice,
      thumbnail: product.thumbnail,
      stock: product.stock,
    });
    toast.success(`${product.title} added to cart`);
  }

  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      <Link
        href={`/products/${product.id}`}
        className="bg-muted focus-visible:ring-ring relative block aspect-square overflow-hidden focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {hasDiscount && (
          <Badge variant="destructive" className="absolute top-3 left-3">
            -{Math.round(product.discountPercentage)}%
          </Badge>
        )}
        {outOfStock && (
          <Badge variant="secondary" className="absolute top-3 right-3">
            Out of stock
          </Badge>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Badge variant="outline" className="text-muted-foreground w-fit capitalize">
          {product.category}
        </Badge>

        <Link
          href={`/products/${product.id}`}
          className="focus-visible:ring-ring line-clamp-2 rounded-sm text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
        >
          {product.title}
        </Link>

        <div className="text-muted-foreground flex items-center gap-1 text-sm">
          <Star className="size-3.5 fill-current text-amber-500" aria-hidden="true" />
          <span aria-label={`Rated ${product.rating} out of 5`}>{product.rating.toFixed(1)}</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold">{formatPrice(finalPrice)}</span>
            {hasDiscount && (
              <span className="text-muted-foreground text-xs line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={handleAddToCart}
            disabled={outOfStock}
            aria-label={`Add ${product.title} to cart`}
          >
            Add
          </Button>
        </div>
      </div>
    </Card>
  );
}
