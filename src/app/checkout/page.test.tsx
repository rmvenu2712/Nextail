import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CheckoutPage from "./page";
import { useCartStore } from "@/store/cart-store";

const replace = jest.fn();
const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace, push }),
}));

const cartItem = {
  productId: 1,
  title: "Mascara",
  price: 9.99,
  thumbnail: "/a.png",
  quantity: 1,
  stock: 5,
};

describe("CheckoutPage", () => {
  beforeEach(() => {
    replace.mockClear();
    push.mockClear();
    useCartStore.setState({ items: [] });
  });

  it("sends an empty cart back to the cart page", async () => {
    render(<CheckoutPage />);

    await waitFor(() => expect(replace).toHaveBeenCalledWith("/cart"));
    expect(push).not.toHaveBeenCalled();
  });

  it("keeps a shopper with items on the checkout form", async () => {
    useCartStore.setState({ items: [cartItem] });
    render(<CheckoutPage />);

    expect(await screen.findByRole("heading", { name: "Checkout" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Contact information" })).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });

  it("goes to the success page after placing an order instead of the empty cart", async () => {
    const user = userEvent.setup();
    useCartStore.setState({ items: [cartItem] });
    render(<CheckoutPage />);

    await screen.findByRole("heading", { name: "Contact information" });
    await user.type(screen.getByLabelText("Full name"), "Jane Doe");
    await user.type(screen.getByLabelText("Email"), "jane@example.com");
    await user.type(screen.getByLabelText("Phone"), "5551234567");
    await user.click(screen.getByRole("button", { name: "Continue" }));

    await screen.findByRole("heading", { name: "Shipping address" });
    await user.type(screen.getByLabelText("Street address"), "123 Main St");
    await user.type(screen.getByLabelText("City"), "Springfield");
    await user.type(screen.getByLabelText("State / Region"), "IL");
    await user.type(screen.getByLabelText("Postal code"), "62704");
    await user.type(screen.getByLabelText("Country"), "USA");
    await user.click(screen.getByRole("button", { name: "Continue" }));

    await screen.findByRole("heading", { name: "Payment details" });
    await user.type(screen.getByLabelText("Name on card"), "Jane Doe");
    await user.type(screen.getByLabelText("Card number"), "4242424242424242");
    await user.type(screen.getByLabelText("Expiry (MM/YY)"), "04/28");
    await user.type(screen.getByLabelText("CVC"), "123");
    await user.click(screen.getByRole("button", { name: "Continue" }));

    await screen.findByRole("heading", { name: "Review your order" });
    await user.click(screen.getByRole("button", { name: "Place order" }));

    await waitFor(
      () =>
        expect(push).toHaveBeenCalledWith(
          expect.stringMatching(/^\/checkout\/success\?order=SP-\d{6}$/),
        ),
      { timeout: 3000 },
    );
    expect(replace).not.toHaveBeenCalled();
    expect(useCartStore.getState().items).toHaveLength(0);
  }, 15000);
});
