import { render } from "@testing-library/react";
import { axe } from "jest-axe";
import { ProductCard } from "./product-card";
import { mockProduct } from "@/mocks/data";

describe("ProductCard accessibility", () => {
  it("has no axe violations when in stock", async () => {
    const { container } = render(<ProductCard product={mockProduct} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("has no axe violations when out of stock", async () => {
    const { container } = render(<ProductCard product={{ ...mockProduct, stock: 0 }} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
