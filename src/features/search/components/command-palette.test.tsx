import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommandPalette } from "./command-palette";
import { useUIStore } from "@/store/ui-store";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

describe("CommandPalette", () => {
  beforeEach(() => {
    push.mockClear();
    useUIStore.setState({ isSearchOpen: false });
    global.fetch = jest.fn().mockResolvedValue({
      json: async () => ({ products: [{ id: 1, title: "Mascara", price: 9.99 }] }),
    }) as unknown as typeof fetch;
  });

  it("renders nothing when closed", () => {
    const { container } = render(<CommandPalette />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders the search input when open", () => {
    useUIStore.setState({ isSearchOpen: true });
    render(<CommandPalette />);
    expect(screen.getByPlaceholderText("Search products...")).toBeInTheDocument();
  });

  it("closes when Escape is pressed", async () => {
    const user = userEvent.setup();
    useUIStore.setState({ isSearchOpen: true });
    render(<CommandPalette />);

    await user.keyboard("{Escape}");

    expect(useUIStore.getState().isSearchOpen).toBe(false);
  });

  it("shows search results and navigates on selection", async () => {
    const user = userEvent.setup();
    useUIStore.setState({ isSearchOpen: true });
    render(<CommandPalette />);

    await user.type(screen.getByPlaceholderText("Search products..."), "mascara");

    const result = await waitFor(() => screen.getByText("Mascara"));
    await user.click(result);

    expect(push).toHaveBeenCalledWith("/products/1");
  });
});
