import { render, screen } from "@testing-library/react";
import { Footer } from "./footer";

describe("Footer", () => {
  it("renders the current year in the copyright line", () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });

  it("renders the tech stack credit", () => {
    render(<Footer />);
    expect(screen.getByText(/built with next\.js/i)).toBeInTheDocument();
  });
});
