import type { Product, ProductListResponse } from "@/types";

export const mockProduct: Product = {
  id: 1,
  title: "Essence Mascara Lash Princess",
  description: "The Essence Mascara Lash Princess is a popular mascara.",
  category: "beauty",
  price: 9.99,
  discountPercentage: 10.48,
  rating: 2.56,
  stock: 99,
  tags: ["beauty", "mascara"],
  brand: "Essence",
  sku: "BEA-ESS-ESS-001",
  weight: 2,
  dimensions: { width: 23.17, height: 14.43, depth: 28.01 },
  warrantyInformation: "1 week warranty",
  shippingInformation: "Ships in 1 month",
  availabilityStatus: "In Stock",
  reviews: [],
  returnPolicy: "30 days return policy",
  minimumOrderQuantity: 1,
  thumbnail: "https://cdn.dummyjson.com/products/images/beauty/mascara/thumbnail.png",
  images: ["https://cdn.dummyjson.com/products/images/beauty/mascara/1.png"],
};

export const mockProductList: ProductListResponse = {
  products: [mockProduct],
  total: 1,
  skip: 0,
  limit: 12,
};
