import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/api";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const limit = Number(request.nextUrl.searchParams.get("limit") ?? "10");

  if (!q.trim()) {
    return NextResponse.json({ products: [], total: 0, skip: 0, limit });
  }

  try {
    const data = await getProducts({ q, limit }, false);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to search products" }, { status: 502 });
  }
}
