import { apiFetch } from "./client";

export interface CartProduct {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedTotal: number;
  thumbnail: string;
}

export interface Cart {
  id: number;
  products: CartProduct[];
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface CartListResponse {
  carts: Cart[];
  total: number;
  skip: number;
  limit: number;
}

export async function getAllCarts(revalidate: number | false = 60): Promise<CartListResponse> {
  return apiFetch<CartListResponse>(`/carts?limit=0`, { revalidate });
}
