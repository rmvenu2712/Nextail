import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CheckoutForm } from "./checkout-form";
import { useCartStore } from "@/store/cart-store";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

describe("CheckoutForm", () => {
  beforeEach(() => {
    push.mockClear();
    useCartStore.setState({
      items: [
        { productId: 1, title: "Mascara", price: 9.99, thumbnail: "/a.png", quantity: 1, stock: 5 },
      ],
    });
  });

  it("starts on the contact step", () => {
    render(<CheckoutForm />);
    expect(screen.getByRole("heading", { name: "Contact information" })).toBeInTheDocument();
  });

  it("blocks advancing past the contact step with invalid data", async () => {
    const user = userEvent.setup();
    render(<CheckoutForm />);

    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(await screen.findByText("Enter your full name")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Contact information" })).toBeInTheDocument();
  });

  it("advances to the shipping step once contact info is valid", async () => {
    const user = userEvent.setup();
    render(<CheckoutForm />);

    await user.type(screen.getByLabelText("Full name"), "Jane Doe");
    await user.type(screen.getByLabelText("Email"), "jane@example.com");
    await user.type(screen.getByLabelText("Phone"), "5551234567");
    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(await screen.findByRole("heading", { name: "Shipping address" })).toBeInTheDocument();
  });

  it("allows going back a step", async () => {
    const user = userEvent.setup();
    render(<CheckoutForm />);

    await user.type(screen.getByLabelText("Full name"), "Jane Doe");
    await user.type(screen.getByLabelText("Email"), "jane@example.com");
    await user.type(screen.getByLabelText("Phone"), "5551234567");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    await screen.findByRole("heading", { name: "Shipping address" });

    await user.click(screen.getByRole("button", { name: "Back" }));

    expect(await screen.findByRole("heading", { name: "Contact information" })).toBeInTheDocument();
  });

  it("walks through every step and places the order", async () => {
    const user = userEvent.setup();
    render(<CheckoutForm />);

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
    expect(screen.getByText(/mascara × 1/i)).toBeInTheDocument();
    expect(screen.getByText(/card ending in 4242/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Place order" }));

    await waitFor(
      () =>
        expect(push).toHaveBeenCalledWith(
          expect.stringMatching(/^\/checkout\/success\?order=SP-\d{6}$/),
        ),
      { timeout: 3000 },
    );
    expect(useCartStore.getState().items).toHaveLength(0);
  }, 10000);
});
