import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import Categories from "./Categories";

// Mock products
vi.mock("../../data/products", () => ({
  default: [
    { id: 1, name: "Potato Chips", category: "Snacks", price: 30 },
    { id: 2, name: "Basmati Rice", category: "Rice & Dal", price: 150 },
    { id: 3, name: "Wheat Flour", category: "Flours", price: 80 },
    { id: 4, name: "Apple", category: "Fruits", price: 120 },
    { id: 5, name: "Milk", category: "Dairy", price: 50 },
  ],
}));

// Mock ProductCard
vi.mock("../../components/ProductCard/ProductCard", () => ({
  default: ({ product }) => (
    <div data-testid="product-card">{product.name}</div>
  ),
}));

describe("Categories Component Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  // 1. Render heading
  it("renders the category page heading", () => {
    render(<Categories />);

    expect(
      screen.getByRole("heading", { name: "SNACKS & GROCERIES" }),
    ).toBeInTheDocument();
  });

  // 2. Render description
  it("renders the category description", () => {
    render(<Categories />);

    expect(
      screen.getByText("Discover your everyday grocery essentials."),
    ).toBeInTheDocument();
  });

  // 3. Render filters
  it("displays the filters section", () => {
    render(<Categories />);

    expect(
      screen.getByRole("heading", { name: "FILTERS" }),
    ).toBeInTheDocument();
  });

  // 4. Display categories
  it("displays all category options", () => {
    render(<Categories />);

    expect(screen.getByLabelText("All")).toBeInTheDocument();
    expect(screen.getByLabelText("Snacks")).toBeInTheDocument();
    expect(screen.getByLabelText("Rice & Dal")).toBeInTheDocument();
    expect(screen.getByLabelText("Flours")).toBeInTheDocument();
    expect(screen.getByLabelText("Personal Care")).toBeInTheDocument();
    expect(screen.getByLabelText("Vegetables")).toBeInTheDocument();
    expect(screen.getByLabelText("Fruits")).toBeInTheDocument();
    expect(screen.getByLabelText("Dairy")).toBeInTheDocument();
    expect(screen.getByLabelText("Dry Fruits")).toBeInTheDocument();
  });

  // 5. Default selected category
  it("selects All category by default", () => {
    render(<Categories />);

    expect(screen.getByLabelText("All")).toBeChecked();
  });

  // 6. Display all products
  it("displays all products by default", () => {
    render(<Categories />);

    expect(screen.getAllByTestId("product-card")).toHaveLength(5);
  });

  // 7. Display product count
  it("displays the correct number of products", () => {
    render(<Categories />);

    expect(screen.getByText("5 Products Available")).toBeInTheDocument();
  });

  // 8. Filter by Snacks
  it("filters products by Snacks category", () => {
    render(<Categories />);

    fireEvent.click(screen.getByLabelText("Snacks"));

    expect(screen.getByText("Potato Chips")).toBeInTheDocument();
    expect(screen.queryByText("Basmati Rice")).not.toBeInTheDocument();
    expect(screen.getByText("1 Products Available")).toBeInTheDocument();
  });

  // 9. Filter by Rice & Dal
  it("filters products by Rice & Dal category", () => {
    render(<Categories />);

    fireEvent.click(screen.getByLabelText("Rice & Dal"));

    expect(screen.getByText("Basmati Rice")).toBeInTheDocument();
    expect(screen.queryByText("Potato Chips")).not.toBeInTheDocument();
  });

  // 10. Filter by Fruits
  it("filters products by Fruits category", () => {
    render(<Categories />);

    fireEvent.click(screen.getByLabelText("Fruits"));

    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.queryByText("Milk")).not.toBeInTheDocument();
  });

  // 11. Return to All category
  it("displays all products when All category is selected", () => {
    render(<Categories />);

    fireEvent.click(screen.getByLabelText("Snacks"));
    fireEvent.click(screen.getByLabelText("All"));

    expect(screen.getAllByTestId("product-card")).toHaveLength(5);
  });

  // 12. Search input
  it("allows users to enter a product name", () => {
    render(<Categories />);

    const searchInput = screen.getByPlaceholderText("Search products...");

    fireEvent.change(searchInput, {
      target: { value: "Apple" },
    });

    expect(searchInput).toHaveValue("Apple");
  });

  // 13. Search product
  it("filters products based on search text", () => {
    render(<Categories />);

    fireEvent.change(screen.getByPlaceholderText("Search products..."), {
      target: { value: "Apple" },
    });

    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.queryByText("Potato Chips")).not.toBeInTheDocument();
  });

  // 14. Case-insensitive search
  it("searches products without case sensitivity", () => {
    render(<Categories />);

    fireEvent.change(screen.getByPlaceholderText("Search products..."), {
      target: { value: "apple" },
    });

    expect(screen.getByText("Apple")).toBeInTheDocument();
  });

  // 15. Search with no results
  it("displays no products found when search has no matches", () => {
    render(<Categories />);

    fireEvent.change(screen.getByPlaceholderText("Search products..."), {
      target: { value: "Laptop" },
    });

    expect(screen.getByText("No products found!")).toBeInTheDocument();
  });

  // 16. Display sort options
  it("displays all sorting options", () => {
    render(<Categories />);

    expect(screen.getByRole("option", { name: "Sort By" })).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Price: Low to High" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Price: High to Low" }),
    ).toBeInTheDocument();
  });

  // 17. Default sorting
  it("selects default sorting initially", () => {
    render(<Categories />);

    expect(screen.getByRole("combobox")).toHaveValue("default");
  });

  // 18. Sort low to high
  it("sorts products by price from low to high", () => {
    render(<Categories />);

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "low" },
    });

    const productCards = screen.getAllByTestId("product-card");

    expect(productCards[0]).toHaveTextContent("Potato Chips");
    expect(productCards[1]).toHaveTextContent("Milk");
    expect(productCards[2]).toHaveTextContent("Wheat Flour");
  });

  // 19. Sort high to low
  it("sorts products by price from high to low", () => {
    render(<Categories />);

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "high" },
    });

    const productCards = screen.getAllByTestId("product-card");

    expect(productCards[0]).toHaveTextContent("Basmati Rice");
    expect(productCards[1]).toHaveTextContent("Apple");
    expect(productCards[2]).toHaveTextContent("Wheat Flour");
  });

  // 20. Combine category and search
  it("combines category filtering with product search", () => {
    render(<Categories />);

    fireEvent.click(screen.getByLabelText("Snacks"));

    fireEvent.change(screen.getByPlaceholderText("Search products..."), {
      target: { value: "Potato" },
    });

    expect(screen.getByText("Potato Chips")).toBeInTheDocument();
    expect(screen.getByText("1 Products Available")).toBeInTheDocument();
  });
});
