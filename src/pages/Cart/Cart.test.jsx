import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route, useLocation } from "react-router-dom";
import Cart from "./Cart";

// Mock CartContext
const mockUseCart = vi.hoisted(() => vi.fn());

vi.mock("../../context/CartContext", () => ({
  useCart: mockUseCart,
}));

// Sample products
const sampleCart = [
  {
    id: 1,
    name: "Apple",
    price: 100,
    quantity: 2,
    image: "apple.jpg",
  },
  {
    id: 2,
    name: "Milk",
    price: 50,
    quantity: 1,
    image: "milk.jpg",
  },
];

// Component to check navigation
function LocationDisplay() {
  const location = useLocation();

  return <div data-testid="current-location">{location.pathname}</div>;
}

// Render Cart with Router
function renderCart() {
  return render(
    <MemoryRouter initialEntries={["/cart"]}>
      <Routes>
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<h1>Checkout Page</h1>} />
        <Route path="/products" element={<h1>Products Page</h1>} />
      </Routes>

      <LocationDisplay />
    </MemoryRouter>,
  );
}

describe("Cart Component Tests", () => {
  let mockRemoveFromCart;
  let mockUpdateQuantity;

  beforeEach(() => {
    mockRemoveFromCart = vi.fn();
    mockUpdateQuantity = vi.fn();

    mockUseCart.mockReturnValue({
      cart: sampleCart.map((item) => ({ ...item })),
      removeFromCart: mockRemoveFromCart,
      updateQuantity: mockUpdateQuantity,
    });
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  // 1. Render Cart
  it("renders the cart heading", () => {
    renderCart();

    expect(
      screen.getByRole("heading", { name: /your shopping cart/i }),
    ).toBeInTheDocument();
  });

  // 2. Display total items
  it("displays the total quantity of cart items", () => {
    renderCart();

    expect(
      screen.getByRole("heading", {
        name: "Your Shopping Cart (3 items)",
      }),
    ).toBeInTheDocument();
  });

  // 3. Display products
  it("displays all cart products", () => {
    renderCart();

    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.getByText("Milk")).toBeInTheDocument();
  });

  // 4. Display product images
  it("displays product images with correct alt text", () => {
    renderCart();

    expect(screen.getByAltText("Apple")).toHaveAttribute("src", "apple.jpg");

    expect(screen.getByAltText("Milk")).toHaveAttribute("src", "milk.jpg");
  });

  // 5. Display product quantity
  it("displays the correct product quantities", () => {
    renderCart();

    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  // 6. Increase quantity
  it("increases product quantity when plus button is clicked", () => {
    renderCart();

    const increaseButtons = screen.getAllByRole("button", {
      name: "Increase quantity",
    });

    fireEvent.click(increaseButtons[0]);

    expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 3);
  });

  // 7. Decrease quantity
  it("decreases product quantity when minus button is clicked", () => {
    renderCart();

    const decreaseButtons = screen.getAllByRole("button", {
      name: "Decrease quantity",
    });

    fireEvent.click(decreaseButtons[0]);

    expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 1);
  });

  // 8. Disable decrease button
  it("disables decrease button when quantity is one", () => {
    mockUseCart.mockReturnValue({
      cart: [{ ...sampleCart[1] }],
      removeFromCart: mockRemoveFromCart,
      updateQuantity: mockUpdateQuantity,
    });

    renderCart();

    const decreaseButton = screen.getByRole("button", {
      name: "Decrease quantity",
    });

    expect(decreaseButton).toBeDisabled();
  });

  // 9. Remove product
  it("removes a product when Remove button is clicked", () => {
    renderCart();

    const removeButtons = screen.getAllByRole("button", {
      name: "Remove",
    });

    fireEvent.click(removeButtons[0]);

    expect(mockRemoveFromCart).toHaveBeenCalledWith(1);
  });

  // 10. Calculate subtotal
  it("displays the correct subtotal", () => {
    renderCart();

    // (100 * 2) + (50 * 1) = 250
    expect(screen.getByText("₹250")).toBeInTheDocument();
  });

  // 11. Calculate delivery fee
  it("displays delivery fee of 25 when subtotal is below 700", () => {
    renderCart();

    expect(screen.getByText("₹25")).toBeInTheDocument();
  });

  // 12. Calculate total
  it("displays the correct total amount", () => {
    renderCart();

    // Subtotal 250 + Delivery 25 = 275
    expect(screen.getByRole("heading", { name: "₹275" })).toBeInTheDocument();
  });

  // 13. Coupon input
  it("allows the user to enter a coupon code", () => {
    renderCart();

    const couponInput = screen.getByPlaceholderText("Enter coupon code");

    fireEvent.change(couponInput, {
      target: { value: "DAILY5" },
    });

    expect(couponInput).toHaveValue("DAILY5");
  });

  // 14. Apply valid coupon
  it("applies DAILY5 coupon successfully", () => {
    renderCart();

    fireEvent.change(screen.getByPlaceholderText("Enter coupon code"), {
      target: { value: "DAILY5" },
    });

    fireEvent.click(screen.getByRole("button", { name: "APPLY" }));

    expect(
      screen.getByText("Coupon applied successfully! 5% discount."),
    ).toBeInTheDocument();

    // 5% of 250 = 13 after rounding
    expect(screen.getByText("-₹13")).toBeInTheDocument();
  });

  // 15. Apply coupon with lowercase letters
  it("accepts coupon code regardless of letter case", () => {
    renderCart();

    fireEvent.change(screen.getByPlaceholderText("Enter coupon code"), {
      target: { value: "daily5" },
    });

    fireEvent.click(screen.getByRole("button", { name: "APPLY" }));

    expect(
      screen.getByText("Coupon applied successfully! 5% discount."),
    ).toBeInTheDocument();
  });

  // 16. Invalid coupon
  it("displays an error message for an invalid coupon", () => {
    renderCart();

    fireEvent.change(screen.getByPlaceholderText("Enter coupon code"), {
      target: { value: "WRONG10" },
    });

    fireEvent.click(screen.getByRole("button", { name: "APPLY" }));

    expect(screen.getByText("Invalid coupon code!")).toBeInTheDocument();
  });

  // 17. Continue shopping
  it("navigates to products page when Continue Shopping is clicked", () => {
    renderCart();

    fireEvent.click(screen.getByRole("link", { name: /continue shopping/i }));

    expect(screen.getByText("Products Page")).toBeInTheDocument();
  });

  // 18. Navigate to checkout
  it("navigates to checkout when checkout button is clicked", () => {
    renderCart();

    fireEvent.click(
      screen.getByRole("button", {
        name: /proceed to checkout/i,
      }),
    );

    expect(screen.getByText("Checkout Page")).toBeInTheDocument();
  });

  // 19. Display empty cart
  it("displays empty cart message when cart has no products", () => {
    mockUseCart.mockReturnValue({
      cart: [],
      removeFromCart: mockRemoveFromCart,
      updateQuantity: mockUpdateQuantity,
    });

    renderCart();

    expect(screen.getByText("Your cart is empty!")).toBeInTheDocument();
    expect(
      screen.getByText("Add some groceries to your shopping cart."),
    ).toBeInTheDocument();
  });

  // 20. Shop Now button
  it("displays Shop Now button when cart is empty", () => {
    mockUseCart.mockReturnValue({
      cart: [],
      removeFromCart: mockRemoveFromCart,
      updateQuantity: mockUpdateQuantity,
    });

    renderCart();

    expect(screen.getByRole("link", { name: "Shop Now" })).toBeInTheDocument();
  });

  // 21. Empty cart total
  it("displays zero items when cart is empty", () => {
    mockUseCart.mockReturnValue({
      cart: [],
      removeFromCart: mockRemoveFromCart,
      updateQuantity: mockUpdateQuantity,
    });

    renderCart();

    expect(
      screen.getByRole("heading", {
        name: "Your Shopping Cart (0 items)",
      }),
    ).toBeInTheDocument();
  });

  // 22. Delivery information
  it("displays delivery information", () => {
    renderCart();

    expect(
      screen.getByText(/safe delivery protocol guaranteed/i),
    ).toBeInTheDocument();
  });

  // 23. Payment information
  it("displays payment gateway information", () => {
    renderCart();

    expect(screen.getByText("PAYMENT GATEWAYS ENABLED")).toBeInTheDocument();

    expect(screen.getByText("UPI / QR PAYMENT")).toBeInTheDocument();
    expect(screen.getByText("Cash on Delivery")).toBeInTheDocument();
  });
});
