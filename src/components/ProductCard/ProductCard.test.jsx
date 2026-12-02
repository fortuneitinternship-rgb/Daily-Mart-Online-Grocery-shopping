import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { CartProvider } from "../../context/CartContext";
import ProductCard from "./ProductCard";

const product = {
  id: 1,
  image: "🍎",
  name: "Apple",
  price: 100,
  oldPrice: 150,
  rating: 4.5,
  discount: "30% OFF",
};

// Reusable render function
const renderProductCard = () => {
  return render(
    <MemoryRouter>
      <CartProvider>
        <ProductCard product={product} />
      </CartProvider>
    </MemoryRouter>,
  );
};

afterEach(() => {
  cleanup();
});

describe("ProductCard Component Testing", () => {
  // Test 1: Check product image
  it("should display product image", () => {
    renderProductCard();

    expect(screen.getByText("🍎")).toBeInTheDocument();
  });

  // Test 2: Check product name
  it("should display product name", () => {
    renderProductCard();

    expect(screen.getByText("Apple")).toBeInTheDocument();
  });

  // Test 3: Check product price
  it("should display product price", () => {
    renderProductCard();

    expect(screen.getByText("₹100")).toBeInTheDocument();
  });

  // Test 4: Check old price
  it("should display old price", () => {
    renderProductCard();

    expect(screen.getByText("₹150")).toBeInTheDocument();
  });

  // Test 5: Check product rating
  it("should display product rating", () => {
    renderProductCard();

    expect(screen.getByText("⭐ 4.5")).toBeInTheDocument();
  });

  // Test 6: Check discount
  it("should display discount badge", () => {
    renderProductCard();

    expect(screen.getByText(/33\s*% OFF/)).toBeInTheDocument();
  });

  // Test 7: Check Add to Cart button
  it("should display Add to Cart button", () => {
    renderProductCard();

    expect(
      screen.getAllByRole("button", { name: /add to cart/i }).length,
    ).toBeGreaterThan(0);
  });
});
