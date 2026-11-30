import { render, screen } from "@testing-library/react";
import { RevenueCards } from "./revenue-cards";

describe("RevenueCards", () => {
  it("renders formatted metrics for all four cards", () => {
    render(
      <RevenueCards
        metrics={{
          totalRevenue: 1234.5,
          totalOrders: 42,
          averageOrderValue: 29.4,
          totalUnitsSold: 100,
        }}
      />,
    );

    expect(screen.getByText("Total revenue")).toBeInTheDocument();
    expect(screen.getByText("$1,234.50")).toBeInTheDocument();
    expect(screen.getByText("Total orders")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
    expect(screen.getByText("Average order value")).toBeInTheDocument();
    expect(screen.getByText("$29.40")).toBeInTheDocument();
    expect(screen.getByText("Units sold")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
  });
});
