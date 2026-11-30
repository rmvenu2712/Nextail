import { render, screen } from "@testing-library/react";
import { Pagination } from "./pagination";

describe("Pagination", () => {
  it("renders nothing when there is only one page", () => {
    const { container } = render(<Pagination currentPage={1} totalPages={1} searchParams={{}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("shows the current page and total pages", () => {
    render(<Pagination currentPage={2} totalPages={5} searchParams={{}} />);
    expect(screen.getByText("Page 2 of 5")).toBeInTheDocument();
  });

  it("disables the previous link on the first page", () => {
    render(<Pagination currentPage={1} totalPages={3} searchParams={{}} />);
    expect(screen.queryByRole("link", { name: "Previous page" })).not.toBeInTheDocument();
    expect(screen.getByLabelText("Previous page")).toHaveAttribute("aria-disabled", "true");
  });

  it("disables the next link on the last page", () => {
    render(<Pagination currentPage={3} totalPages={3} searchParams={{}} />);
    expect(screen.queryByRole("link", { name: "Next page" })).not.toBeInTheDocument();
    expect(screen.getByLabelText("Next page")).toHaveAttribute("aria-disabled", "true");
  });

  it("builds hrefs that preserve existing search params and omit page=1", () => {
    render(
      <Pagination
        currentPage={2}
        totalPages={3}
        searchParams={{ category: "beauty", sortBy: "price" }}
      />,
    );
    const next = screen.getByRole("link", { name: "Next page" });
    expect(next).toHaveAttribute("href", "/products?category=beauty&sortBy=price&page=3");

    const prev = screen.getByRole("link", { name: "Previous page" });
    expect(prev).toHaveAttribute("href", "/products?category=beauty&sortBy=price");
  });
});
