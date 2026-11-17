import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ProductCard from "./ProductCard";

const product = {
  image: "🍎",
  name: "Apple",
  price: 100,
  oldPrice: 150,
  rating: 4.5,
  discount: "30% OFF",
};

describe("ProductCard Component Testing", () => {
  // Test 1: Check product image
  it("should display product image", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByText("🍎")).toBeInTheDocument();
  });

  // Test 2: Check product name
  it("should display product name", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByText("Apple")).toBeInTheDocument();
  });

  // Test 3: Check product price
  it("should display product price", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByText("₹100")).toBeInTheDocument();
  });

  // Test 4: Check old price
  it("should display old price", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByText("₹150")).toBeInTheDocument();
  });

  // Test 5: Check product rating
  it("should display product rating", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByText("⭐ 4.5")).toBeInTheDocument();
  });

  // Test 6: Check discount
  it("should display discount badge", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByText(product.discount)).toBeInTheDocument();
  });

  // Test 7: Check Add to Cart button
  it("should display Add to Cart button", () => {
    render(<ProductCard product={product} />);

    expect(
      screen.getAllByRole("button", { name: "Add to Cart" }).length,
    ).toBeGreaterThan(0);
  });
});
