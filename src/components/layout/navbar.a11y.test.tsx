import { render } from "@testing-library/react";
import { axe } from "jest-axe";
import { Navbar } from "./navbar";
import { useCartStore } from "@/store/cart-store";

describe("Navbar accessibility", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it("has no axe violations", async () => {
    const { container } = render(<Navbar />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
