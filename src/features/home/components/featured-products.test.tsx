import { render, screen } from "@testing-library/react";
import { FeaturedProducts } from "./featured-products";
import { mockProduct } from "@/mocks/data";

describe("FeaturedProducts", () => {
  it("renders a product card for each product", () => {
    render(<FeaturedProducts products={[mockProduct]} />);
    expect(screen.getByText(mockProduct.title)).toBeInTheDocument();
  });

  it("shows a fallback message when there are no products", () => {
    render(<FeaturedProducts products={[]} />);
    expect(screen.getByText(/unavailable right now/i)).toBeInTheDocument();
  });
});
