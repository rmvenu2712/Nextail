import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TopProductsTable } from "./top-products-table";
import type { TopProduct } from "../lib/compute-metrics";

const products: TopProduct[] = [
  { id: 1, title: "Alpha", thumbnail: "/a.png", unitsSold: 5, revenue: 50 },
  { id: 2, title: "Beta", thumbnail: "/b.png", unitsSold: 20, revenue: 10 },
];

function getBodyRows() {
  return screen.getAllByRole("row").slice(1);
}

describe("TopProductsTable", () => {
  it("sorts by revenue descending by default", () => {
    render(<TopProductsTable products={products} />);
    const rows = getBodyRows();
    expect(within(rows[0]).getByText("Alpha")).toBeInTheDocument();
    expect(within(rows[1]).getByText("Beta")).toBeInTheDocument();
  });

  it("toggles sort direction when clicking the same column header twice", async () => {
    const user = userEvent.setup();
    render(<TopProductsTable products={products} />);

    await user.click(screen.getByRole("button", { name: /revenue/i }));

    const rows = getBodyRows();
    expect(within(rows[0]).getByText("Beta")).toBeInTheDocument();
    expect(within(rows[1]).getByText("Alpha")).toBeInTheDocument();
  });

  it("sorts by a different column when its header is clicked", async () => {
    const user = userEvent.setup();
    render(<TopProductsTable products={products} />);

    await user.click(screen.getByRole("button", { name: /units sold/i }));

    const rows = getBodyRows();
    expect(within(rows[0]).getByText("Beta")).toBeInTheDocument();
  });
});
