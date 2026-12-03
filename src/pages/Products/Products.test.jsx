import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Products from "./Products";
import products from "../../data/products";

vi.mock("../../components/ProductCard/ProductCard", () => ({
  default: ({ product }) => (
    <div data-testid="product-card">
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
    </div>
  ),
}));

describe("Products Component", () => {
  const renderProducts = () =>
    render(
      <MemoryRouter>
        <Products />
      </MemoryRouter>,
    );

  it("renders the Products page", () => {
    renderProducts();

    expect(
      screen.getByRole("heading", { name: "All Products" }),
    ).toBeInTheDocument();
  });

  it("displays all products", () => {
    renderProducts();

    expect(screen.getAllByTestId("product-card")).toHaveLength(products.length);
  });

  it("displays every product name", () => {
    renderProducts();

    products.forEach((product) => {
      expect(
        screen.getByRole("heading", { name: product.name }),
      ).toBeInTheDocument();
    });
  });

  it("displays every product price", () => {
    renderProducts();

    const priceElements = screen.getAllByText(/^₹\d+$/);

    expect(priceElements).toHaveLength(products.length);

    products.forEach((product) => {
      expect(
        priceElements.some(
          (element) =>
            element.textContent.replace(/\s/g, "") === `₹${product.price}`,
        ),
      ).toBe(true);
    });
  });
  it("renders the products inside a Bootstrap row", () => {
    const { container } = renderProducts();

    expect(container.querySelector(".row")).toBeInTheDocument();
  });

  it("renders each product inside a Bootstrap column", () => {
    const { container } = renderProducts();

    expect(container.querySelectorAll(".col-md-3.mb-4")).toHaveLength(
      products.length,
    );
  });

  it("renders the main container", () => {
    const { container } = renderProducts();

    expect(container.querySelector(".container")).toBeInTheDocument();
  });

  it("renders the correct number of product cards", () => {
    renderProducts();

    expect(screen.getAllByTestId("product-card").length).toBe(products.length);
  });
});
