import { render, screen } from "@testing-library/react";
import { CategoryGrid } from "./category-grid";
import type { Category } from "@/types";

const categories: Category[] = [
  { slug: "beauty", name: "Beauty", url: "" },
  { slug: "smartphones", name: "Smartphones", url: "" },
];

describe("CategoryGrid", () => {
  it("renders a link for each category", () => {
    render(<CategoryGrid categories={categories} />);
    expect(screen.getByRole("link", { name: "Beauty" })).toHaveAttribute(
      "href",
      "/products?category=beauty",
    );
    expect(screen.getByRole("link", { name: "Smartphones" })).toHaveAttribute(
      "href",
      "/products?category=smartphones",
    );
  });

  it("renders nothing when there are no categories", () => {
    const { container } = render(<CategoryGrid categories={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
