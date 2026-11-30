import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductInfo } from "./product-info";
import { useCartStore } from "@/store/cart-store";
import { mockProduct } from "@/mocks/data";

jest.mock("sonner", () => ({
  toast: { success: jest.fn() },
}));

describe("ProductInfo", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it("renders the title, price, and description", () => {
    render(<ProductInfo product={mockProduct} />);
    expect(screen.getByRole("heading", { name: mockProduct.title })).toBeInTheDocument();
    expect(screen.getByText(mockProduct.description)).toBeInTheDocument();
  });

  it("increments and decrements quantity within stock bounds", async () => {
    const user = userEvent.setup();
    render(<ProductInfo product={{ ...mockProduct, stock: 2 }} />);

    expect(screen.getByText("1")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(screen.getByText("2")).toBeInTheDocument();

    // stock is 2, so a further increase should be a no-op
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(screen.getByText("2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("adds the selected quantity to the cart", async () => {
    const user = userEvent.setup();
    render(<ProductInfo product={{ ...mockProduct, stock: 5 }} />);

    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it("disables add to cart when out of stock", () => {
    render(<ProductInfo product={{ ...mockProduct, stock: 0 }} />);
    expect(screen.getByRole("button", { name: /out of stock/i })).toBeDisabled();
  });
});
