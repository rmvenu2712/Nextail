import { render, screen } from "@testing-library/react";
import { SalesChart } from "./sales-chart";

const data = [
  { day: "Mon", revenue: 100 },
  { day: "Tue", revenue: 200 },
];

describe("SalesChart", () => {
  it("renders a labeled chart region", () => {
    render(<SalesChart data={data} />);
    expect(screen.getByText("Revenue trend")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /revenue by day of week/i })).toBeInTheDocument();
  });
});
