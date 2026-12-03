import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

const mockProducts = vi.hoisted(() => [
  { id: 1, name: "Apple", price: 100 },
  { id: 2, name: "Milk", price: 50 },
  { id: 3, name: "Rice", price: 200 },
]);

vi.mock("../../data/products.js", () => ({
  default: mockProducts,
}));

vi.mock("../../components/Carousel/Carousel", () => ({
  default: () => <div data-testid="home-carousel">Carousel Component</div>,
}));

vi.mock("../../components/ProductCard/ProductCard", () => ({
  default: ({ product }) => (
    <div data-testid="product-card">{product.name}</div>
  ),
}));

const renderHome = () =>
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );

describe("Home Component Tests", () => {
  // 1. Render Home component
  it("renders Home component", () => {
    renderHome();

    expect(
      screen.getByText("Fresh Groceries Delivered to Your Door"),
    ).toBeInTheDocument();
  });

  // 2. Render Carousel
  it("renders Carousel component", () => {
    renderHome();

    expect(screen.getByTestId("home-carousel")).toBeInTheDocument();
  });

  // 3. Render hero heading
  it("displays hero heading", () => {
    renderHome();

    expect(
      screen.getByRole("heading", {
        name: "Fresh Groceries Delivered to Your Door",
      }),
    ).toBeInTheDocument();
  });

  // 4. Render hero description
  it("displays hero description", () => {
    renderHome();

    expect(
      screen.getByText("Shop your everyday groceries at the best prices."),
    ).toBeInTheDocument();
  });

  // 5. Render Shop Now button
  it("displays Shop Now button", () => {
    renderHome();

    expect(screen.getByRole("link", { name: "Shop Now" })).toBeInTheDocument();
  });

  // 6. Check Shop Now navigation
  it("navigates to products page through Shop Now", () => {
    renderHome();

    expect(screen.getByRole("link", { name: "Shop Now" })).toHaveAttribute(
      "href",
      "/products",
    );
  });

  // 7. Render Shop by Category heading
  it("displays Shop by Category heading", () => {
    renderHome();

    expect(
      screen.getByRole("heading", { name: "Shop by Category" }),
    ).toBeInTheDocument();
  });

  // 8. Display Snacks category
  it("displays Snacks category", () => {
    renderHome();

    expect(screen.getByText("Snacks")).toBeInTheDocument();
  });

  // 9. Display Rice & Dal category
  it("displays Rice & Dal category", () => {
    renderHome();

    expect(screen.getByText("Rice & Dal")).toBeInTheDocument();
  });

  // 10. Display Flours category
  it("displays Flours category", () => {
    renderHome();

    expect(screen.getByText("Flours")).toBeInTheDocument();
  });

  // 11. Display Daily Needs category
  it("displays Daily Needs category", () => {
    renderHome();

    expect(screen.getByText("Daily Needs")).toBeInTheDocument();
  });

  // 12. Display Coconut category
  it("displays Coconut category", () => {
    renderHome();

    expect(screen.getByText("Coconut")).toBeInTheDocument();
  });

  // 13. Check category navigation
  it("all categories navigate to products page", () => {
    renderHome();

    const categories = [
      "Snacks",
      "Rice & Dal",
      "Flours",
      "Daily Needs",
      "Coconut",
    ];

    categories.forEach((category) => {
      expect(screen.getByRole("link", { name: category })).toHaveAttribute(
        "href",
        "/products",
      );
    });
  });

  // 14. Render Featured Products heading
  it("displays Featured Products heading", () => {
    renderHome();

    expect(
      screen.getByRole("heading", { name: "Featured Products" }),
    ).toBeInTheDocument();
  });

  // 15. Display Apple product
  it("displays Apple product", () => {
    renderHome();

    expect(screen.getByText("Apple")).toBeInTheDocument();
  });

  // 16. Display Milk product
  it("displays Milk product", () => {
    renderHome();

    expect(screen.getByText("Milk")).toBeInTheDocument();
  });

  // 17. Display Rice product
  it("displays Rice product", () => {
    renderHome();

    expect(screen.getByText("Rice")).toBeInTheDocument();
  });

  // 18. Check number of featured products
  it("displays all featured products", () => {
    renderHome();

    expect(screen.getAllByTestId("product-card")).toHaveLength(3);
  });

  // 19. Check ProductCard component
  it("renders ProductCard for every product", () => {
    renderHome();

    const productCards = screen.getAllByTestId("product-card");

    expect(productCards).toHaveLength(mockProducts.length);
  });

  // 20. Check category links
  it("renders five category links", () => {
    renderHome();

    const categoryLinks = [
      "Snacks",
      "Rice & Dal",
      "Flours",
      "Daily Needs",
      "Coconut",
    ];

    categoryLinks.forEach((category) => {
      expect(screen.getByRole("link", { name: category })).toBeInTheDocument();
    });

    expect(categoryLinks).toHaveLength(5);
  });
});
