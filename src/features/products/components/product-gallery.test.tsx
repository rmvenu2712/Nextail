import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductGallery } from "./product-gallery";

const images = ["/a.png", "/b.png", "/c.png"];

describe("ProductGallery", () => {
  it("shows the first image as active by default", () => {
    render(<ProductGallery images={images} title="Mascara" />);
    expect(screen.getByAltText("Mascara — image 1 of 3")).toBeInTheDocument();
  });

  it("does not render thumbnails for a single image", () => {
    render(<ProductGallery images={["/a.png"]} title="Mascara" />);
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
  });

  it("switches the active image when a thumbnail is clicked", async () => {
    const user = userEvent.setup();
    render(<ProductGallery images={images} title="Mascara" />);

    await user.click(screen.getByRole("tab", { name: "Show image 2" }));

    expect(screen.getByAltText("Mascara — image 2 of 3")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Show image 2" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });
});
