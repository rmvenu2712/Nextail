/**
 * @jest-environment node
 */
import { http, HttpResponse } from "msw";
import { getAllCarts } from "./carts";
import { server } from "@/mocks/server";

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe("getAllCarts", () => {
  it("fetches every cart with no limit", async () => {
    const payload = { carts: [], total: 0, skip: 0, limit: 0 };
    server.use(
      http.get("https://dummyjson.com/carts", ({ request }) => {
        expect(new URL(request.url).searchParams.get("limit")).toBe("0");
        return HttpResponse.json(payload);
      }),
    );
    const result = await getAllCarts(false);
    expect(result).toEqual(payload);
  });
});
