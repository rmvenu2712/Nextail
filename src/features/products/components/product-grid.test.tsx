import { render, screen } from "@testing-library/react";
import { ProductGrid } from "./product-grid";
import { mockProduct } from "@/mocks/data";

describe("ProductGrid", () => {
  it("renders a card for each product", () => {
    render(<ProductGrid products={[mockProduct]} />);
    expect(screen.getByText(mockProduct.title)).toBeInTheDocument();
  });

  it("shows an empty state when there are no products", () => {
    render(<ProductGrid products={[]} />);
    expect(screen.getByText("No products found")).toBeInTheDocument();
  });
});
