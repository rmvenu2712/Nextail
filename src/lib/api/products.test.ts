/**
 * @jest-environment node
 */
import { http, HttpResponse } from "msw";
import { getCategories, getFeaturedProducts, getProductById, getProducts } from "./products";
import { ApiError } from "./client";
import { mockProduct, mockProductList } from "@/mocks/data";
import { server } from "@/mocks/server";

// Runs in the Node test environment (not jsdom) so the real global fetch/
// Request/Response are available — msw/node needs them and jsdom doesn't
// provide them without extra polyfilling.

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe("getProducts", () => {
  it("fetches the default product listing", async () => {
    server.use(
      http.get("https://dummyjson.com/products", () => HttpResponse.json(mockProductList)),
    );
    const result = await getProducts({}, false);
    expect(result).toEqual(mockProductList);
  });

  it("uses the search endpoint when a query is given", async () => {
    server.use(
      http.get("https://dummyjson.com/products/search", ({ request }) => {
        expect(new URL(request.url).searchParams.get("q")).toBe("mascara");
        return HttpResponse.json(mockProductList);
      }),
    );
    const result = await getProducts({ q: "mascara" }, false);
    expect(result).toEqual(mockProductList);
  });

  it("uses the category endpoint when a category is given", async () => {
    server.use(
      http.get("https://dummyjson.com/products/category/beauty", () =>
        HttpResponse.json(mockProductList),
      ),
    );
    const result = await getProducts({ category: "beauty" }, false);
    expect(result).toEqual(mockProductList);
  });

  it("falls back to the default listing when category is 'all'", async () => {
    server.use(
      http.get("https://dummyjson.com/products", () => HttpResponse.json(mockProductList)),
    );
    const result = await getProducts({ category: "all" }, false);
    expect(result).toEqual(mockProductList);
  });
});

describe("getProductById", () => {
  it("returns the product for a valid id", async () => {
    server.use(http.get("https://dummyjson.com/products/1", () => HttpResponse.json(mockProduct)));
    const result = await getProductById(1);
    expect(result).toEqual(mockProduct);
  });

  it("throws an ApiError with status 404 for an unknown id", async () => {
    server.use(
      http.get("https://dummyjson.com/products/999999", () =>
        HttpResponse.json({ message: "not found" }, { status: 404 }),
      ),
    );
    await expect(getProductById(999999)).rejects.toBeInstanceOf(ApiError);
  });
});

describe("getFeaturedProducts", () => {
  it("requests products sorted by rating descending", async () => {
    server.use(
      http.get("https://dummyjson.com/products", ({ request }) => {
        const url = new URL(request.url);
        expect(url.searchParams.get("sortBy")).toBe("rating");
        expect(url.searchParams.get("order")).toBe("desc");
        return HttpResponse.json(mockProductList);
      }),
    );
    const result = await getFeaturedProducts(8);
    expect(result).toEqual(mockProductList.products);
  });
});

describe("getCategories", () => {
  it("returns the category list", async () => {
    const categories = [{ slug: "beauty", name: "Beauty", url: "" }];
    server.use(
      http.get("https://dummyjson.com/products/categories", () => HttpResponse.json(categories)),
    );
    const result = await getCategories();
    expect(result).toEqual(categories);
  });
});
