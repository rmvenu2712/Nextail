import { render, screen } from "@testing-library/react";
import { Hero } from "./hero";

describe("Hero", () => {
  it("renders the headline and call-to-action links", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/shoppulse/i);
    expect(screen.getByRole("link", { name: /browse products/i })).toHaveAttribute(
      "href",
      "/products",
    );
    expect(screen.getByRole("link", { name: /view dashboard/i })).toHaveAttribute(
      "href",
      "/dashboard",
    );
  });
});
