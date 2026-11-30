import { render, screen } from "@testing-library/react";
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
});
