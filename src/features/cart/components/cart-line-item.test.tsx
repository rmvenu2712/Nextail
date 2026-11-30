import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartLineItem } from "./cart-line-item";
import { useCartStore } from "@/store/cart-store";

const item = {
  productId: 1,
  title: "Essence Mascara",
  price: 10,
  thumbnail: "/thumb.png",
  quantity: 2,
  stock: 5,
};

describe("CartLineItem", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [item] });
  });

  it("renders the title, quantity, and line total", () => {
    render(<CartLineItem item={item} />);
    expect(screen.getByText("Essence Mascara")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("$20.00")).toBeInTheDocument();
  });

  it("increases quantity in the store when clicking +", async () => {
    const user = userEvent.setup();
    render(<CartLineItem item={item} />);

    await user.click(screen.getByRole("button", { name: "Increase quantity" }));

    expect(useCartStore.getState().items[0].quantity).toBe(3);
  });

  it("disables the increase button at stock limit", () => {
    render(<CartLineItem item={{ ...item, quantity: 5 }} />);
    expect(screen.getByRole("button", { name: "Increase quantity" })).toBeDisabled();
  });

  it("removes the item when clicking the remove button", async () => {
    const user = userEvent.setup();
    render(<CartLineItem item={item} />);

    await user.click(screen.getByRole("button", { name: /remove essence mascara/i }));

    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
