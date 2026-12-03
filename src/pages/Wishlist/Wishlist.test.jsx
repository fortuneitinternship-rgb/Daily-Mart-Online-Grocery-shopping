import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Wishlist from "./Wishlist";

const { mockUseCart, mockAddToCart, mockRemoveFromWishlist } = vi.hoisted(
  () => ({
    mockUseCart: vi.fn(),
    mockAddToCart: vi.fn(),
    mockRemoveFromWishlist: vi.fn(),
  }),
);

vi.mock("../../context/CartContext", () => ({
  useCart: mockUseCart,
}));

const sampleProducts = [
  {
    id: 1,
    name: "Apple",
    price: 100,
    image: "apple.jpg",
  },
  {
    id: 2,
    name: "Milk",
    price: 50,
    image: "milk.jpg",
  },
];

const renderWishlist = (wishlist = []) => {
  mockUseCart.mockReturnValue({
    wishlist,
    addToCart: mockAddToCart,
    removeFromWishlist: mockRemoveFromWishlist,
  });

  return render(
    <MemoryRouter>
      <Wishlist />
    </MemoryRouter>,
  );
};

describe("Wishlist Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the wishlist heading", () => {
    renderWishlist();

    expect(
      screen.getByRole("heading", { name: /My Wishlist/i }),
    ).toBeInTheDocument();
  });

  it("shows the empty wishlist message when there are no products", () => {
    renderWishlist([]);

    expect(
      screen.getByRole("heading", { name: "Your Wishlist is Empty" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Add your favourite products to your wishlist."),
    ).toBeInTheDocument();
  });

  it("shows the Explore Products link when wishlist is empty", () => {
    renderWishlist([]);

    expect(
      screen.getByRole("link", { name: "Explore Products" }),
    ).toHaveAttribute("href", "/products");
  });

  it("does not display product cards when wishlist is empty", () => {
    renderWishlist([]);

    expect(
      screen.queryByRole("button", { name: "Add to Cart" }),
    ).not.toBeInTheDocument();
  });

  it("displays wishlist products", () => {
    renderWishlist(sampleProducts);

    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.getByText("Milk")).toBeInTheDocument();
  });

  it("displays product prices", () => {
    renderWishlist(sampleProducts);

    expect(screen.getByText("₹100")).toBeInTheDocument();
    expect(screen.getByText("₹50")).toBeInTheDocument();
  });

  it("displays product images with correct alt text", () => {
    renderWishlist(sampleProducts);

    expect(screen.getByAltText("Apple")).toHaveAttribute("src", "apple.jpg");
    expect(screen.getByAltText("Milk")).toHaveAttribute("src", "milk.jpg");
  });

  it("renders an Add to Cart button for each product", () => {
    renderWishlist(sampleProducts);

    expect(screen.getAllByRole("button", { name: "Add to Cart" })).toHaveLength(
      2,
    );
  });

  it("renders a Remove button for each product", () => {
    renderWishlist(sampleProducts);

    expect(screen.getAllByRole("button", { name: /Remove/i })).toHaveLength(2);
  });

  it("calls addToCart with the selected product", () => {
    renderWishlist(sampleProducts);

    const addButtons = screen.getAllByRole("button", { name: "Add to Cart" });

    fireEvent.click(addButtons[0]);

    expect(mockAddToCart).toHaveBeenCalledWith(sampleProducts[0]);
  });

  it("calls addToCart with the correct product when another product is selected", () => {
    renderWishlist(sampleProducts);

    const addButtons = screen.getAllByRole("button", { name: "Add to Cart" });

    fireEvent.click(addButtons[1]);

    expect(mockAddToCart).toHaveBeenCalledWith(sampleProducts[1]);
  });

  it("calls removeFromWishlist with the selected product id", () => {
    renderWishlist(sampleProducts);

    const removeButtons = screen.getAllByRole("button", { name: /Remove/i });

    fireEvent.click(removeButtons[0]);

    expect(mockRemoveFromWishlist).toHaveBeenCalledWith(1);
  });

  it("removes the correct product when another Remove button is clicked", () => {
    renderWishlist(sampleProducts);

    const removeButtons = screen.getAllByRole("button", { name: /Remove/i });

    fireEvent.click(removeButtons[1]);

    expect(mockRemoveFromWishlist).toHaveBeenCalledWith(2);
  });

  it("renders the product cards inside a Bootstrap row", () => {
    const { container } = renderWishlist(sampleProducts);

    expect(container.querySelector(".row")).toBeInTheDocument();
  });

  it("renders product cards with Bootstrap card styling", () => {
    const { container } = renderWishlist(sampleProducts);

    expect(container.querySelectorAll(".card")).toHaveLength(2);
  });

  it("renders the wishlist inside a Bootstrap container", () => {
    const { container } = renderWishlist();

    expect(container.querySelector(".container")).toBeInTheDocument();
  });
});
