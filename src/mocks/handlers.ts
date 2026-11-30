import { http, HttpResponse } from "msw";
import { mockProduct, mockProductList } from "./data";

export const handlers = [
  http.get("https://dummyjson.com/products", () => {
    return HttpResponse.json(mockProductList);
  }),
  http.get("https://dummyjson.com/products/:id", ({ params }) => {
    return HttpResponse.json({ ...mockProduct, id: Number(params.id) });
  }),
  http.get("https://dummyjson.com/products/search", () => {
    return HttpResponse.json(mockProductList);
  }),
  http.get("https://dummyjson.com/products/categories", () => {
    return HttpResponse.json([
      { slug: "beauty", name: "Beauty", url: "https://dummyjson.com/products/category/beauty" },
    ]);
  }),
];
