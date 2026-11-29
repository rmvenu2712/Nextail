import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import { getAllProductIds, getProductById } from "@/lib/api";
import { ProductGallery } from "@/features/products/components/product-gallery";
import { ProductInfo } from "@/features/products/components/product-info";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

// Pre-render every known product id at build time; dummyjson's catalog is
// small and stable enough that this is cheap, and it means product pages
// are served as static HTML with no per-request work.
export async function generateStaticParams() {
  const ids = await getAllProductIds();
  return ids.map((id) => ({ id: String(id) }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const product = await getProductById(Number(id));
    return {
      title: product.title,
      description: product.description,
      openGraph: {
        title: product.title,
        description: product.description,
        images: [{ url: product.thumbnail }],
      },
    };
  } catch {
    return { title: "Product not found" };
  }
}

export const revalidate = 60;
// Every valid id is already covered by generateStaticParams above, so an
// id outside that set is a genuine 404 — falling back to on-demand SSR for
// it would otherwise return a 200 with "not found" markup instead of a
// real 404 status.
export const dynamicParams = false;

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  let product;
  try {
    product = await getProductById(Number(id));
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} title={product.title} />
        <ProductInfo product={product} />
      </div>
    </div>
  );
}
