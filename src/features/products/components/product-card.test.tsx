import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductCard } from "./product-card";
import { useCartStore } from "@/store/cart-store";
import { mockProduct } from "@/mocks/data";

jest.mock("sonner", () => ({
  toast: { success: jest.fn() },
}));

describe("ProductCard", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it("renders the product title, category, and rating", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(mockProduct.title)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.category)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.rating.toFixed(1))).toBeInTheDocument();
  });

  it("shows a discount badge when the product has a discount", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/-\d+%/)).toBeInTheDocument();
  });

  it("does not show an out-of-stock badge when in stock", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.queryByText("Out of stock")).not.toBeInTheDocument();
  });

  it("disables the add-to-cart button when out of stock", () => {
    render(<ProductCard product={{ ...mockProduct, stock: 0 }} />);
    expect(screen.getByRole("button", { name: /add/i })).toBeDisabled();
    expect(screen.getByText("Out of stock")).toBeInTheDocument();
  });

  it("adds the product to the cart when clicking Add", async () => {
    const user = userEvent.setup();
    render(<ProductCard product={mockProduct} />);

    await user.click(
      screen.getByRole("button", { name: new RegExp(`add ${mockProduct.title}`, "i") }),
    );

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].productId).toBe(mockProduct.id);
    expect(items[0].quantity).toBe(1);
  });
});
