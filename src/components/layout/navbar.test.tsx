import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Navbar } from "./navbar";
import { useCartStore } from "@/store/cart-store";
import { useUIStore } from "@/store/ui-store";

describe("Navbar", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
    useUIStore.setState({ isSearchOpen: false });
  });

  it("renders the primary navigation links", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Products" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dashboard" })).toBeInTheDocument();
  });

  it("links the logo to home and the cart icon to /cart", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: /shop\s*pulse/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /cart/i })).toHaveAttribute("href", "/cart");
  });

  it("does not show a cart count badge when the cart is empty", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Cart, 0 items" })).toBeInTheDocument();
  });

  it("shows the current item count once the cart is hydrated", async () => {
    useCartStore.setState({
      items: [
        { productId: 1, title: "Item", price: 10, thumbnail: "/a.png", quantity: 2, stock: 5 },
      ],
    });
    render(<Navbar />);
    expect(await screen.findByRole("link", { name: "Cart, 2 items" })).toBeInTheDocument();
  });

  it("opens the search palette when the search button is clicked", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    await user.click(screen.getAllByRole("button", { name: /open search/i })[0]);

    expect(useUIStore.getState().isSearchOpen).toBe(true);
  });

  it("toggles the mobile menu", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const menuButton = screen.getByRole("button", { name: "Open menu" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await user.click(menuButton);

    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });
});
