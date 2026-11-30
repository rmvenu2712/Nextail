import { render, screen } from "@testing-library/react";
import { Providers } from "./providers";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

describe("Providers", () => {
  it("renders the navbar, footer, and page content", () => {
    render(
      <Providers>
        <p>page content</p>
      </Providers>,
    );
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByText("page content")).toBeInTheDocument();
  });

  it("gives the main landmark the id used by the skip link", () => {
    render(
      <Providers>
        <p>page content</p>
      </Providers>,
    );
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
  });
});
