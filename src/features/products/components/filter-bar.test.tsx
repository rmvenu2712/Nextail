import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FilterBar } from "./filter-bar";
import type { Category } from "@/types";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/products",
  useSearchParams: () => new URLSearchParams(),
}));

const categories: Category[] = [
  { slug: "beauty", name: "Beauty", url: "" },
  { slug: "smartphones", name: "Smartphones", url: "" },
];

describe("FilterBar", () => {
  beforeEach(() => {
    push.mockClear();
  });

  it("renders the search input and filter selects", () => {
    render(<FilterBar categories={categories} />);
    expect(screen.getByRole("searchbox")).toBeInTheDocument();
    expect(screen.getByLabelText("Category")).toBeInTheDocument();
    expect(screen.getByLabelText("Sort by")).toBeInTheDocument();
  });

  it("lists every category plus 'All categories'", () => {
    render(<FilterBar categories={categories} />);
    const select = screen.getByLabelText("Category") as HTMLSelectElement;
    const options = Array.from(select.options).map((o) => o.textContent);
    expect(options).toEqual(["All categories", "Beauty", "Smartphones"]);
  });

  it("navigates with the search query on submit", async () => {
    const user = userEvent.setup();
    render(<FilterBar categories={categories} />);

    await user.type(screen.getByRole("searchbox"), "phone");
    await user.click(screen.getByRole("button", { name: "Search" }));

    expect(push).toHaveBeenCalledWith("/products?q=phone");
  });

  it("navigates with the selected category", async () => {
    const user = userEvent.setup();
    render(<FilterBar categories={categories} />);

    await user.selectOptions(screen.getByLabelText("Category"), "smartphones");

    expect(push).toHaveBeenCalledWith("/products?category=smartphones");
  });

  it("navigates with sortBy and order when a sort option is chosen", async () => {
    const user = userEvent.setup();
    render(<FilterBar categories={categories} />);

    await user.selectOptions(screen.getByLabelText("Sort by"), "price-desc");

    expect(push).toHaveBeenCalledWith("/products?sortBy=price&order=desc");
  });
});
