import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Checkout from "./Checkout";

const mockUseCart = vi.hoisted(() => vi.fn());
const mockNavigate = vi.hoisted(() => vi.fn());

vi.mock("../../context/CartContext", () => ({
  useCart: mockUseCart,
}));

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const sampleCart = [
  {
    id: 1,
    name: "Apple",
    price: 100,
    quantity: 2,
  },
  {
    id: 2,
    name: "Milk",
    price: 50,
    quantity: 1,
  },
];

describe("Checkout Component Tests", () => {
  let mockPlaceOrder;

  beforeEach(() => {
    mockPlaceOrder = vi.fn().mockReturnValue({
      id: "DM123",
    });

    mockUseCart.mockReturnValue({
      cart: sampleCart.map((item) => ({ ...item })),
      placeOrder: mockPlaceOrder,
    });

    mockNavigate.mockClear();
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  // 1. Render checkout heading
  it("renders Checkout heading", () => {
    render(<Checkout />);

    expect(
      screen.getByRole("heading", { name: "Checkout" }),
    ).toBeInTheDocument();
  });

  // 2. Render delivery details
  it("renders Delivery Details heading", () => {
    render(<Checkout />);

    expect(
      screen.getByRole("heading", { name: "Delivery Details" }),
    ).toBeInTheDocument();
  });

  // 3. Render form fields
  it("displays all customer detail fields", () => {
    render(<Checkout />);

    expect(screen.getByPlaceholderText("Full Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email Address")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Phone Number")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Delivery Address")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Pincode")).toBeInTheDocument();
  });

  // 4. Render payment methods
  it("displays all payment methods", () => {
    render(<Checkout />);

    expect(
      screen.getByRole("option", { name: "Cash on Delivery" }),
    ).toBeInTheDocument();

    expect(screen.getByRole("option", { name: "UPI" })).toBeInTheDocument();

    expect(
      screen.getByRole("option", { name: "Credit / Debit Card" }),
    ).toBeInTheDocument();
  });

  // 5. Render order summary
  it("renders Order Summary heading", () => {
    render(<Checkout />);

    expect(
      screen.getByRole("heading", { name: "Order Summary" }),
    ).toBeInTheDocument();
  });

  // 6. Display cart products
  it("displays products in the order summary", () => {
    render(<Checkout />);

    expect(screen.getByText("Apple × 2")).toBeInTheDocument();
    expect(screen.getByText("Milk × 1")).toBeInTheDocument();
  });

  // 7. Calculate subtotal
  it("displays correct subtotal", () => {
    render(<Checkout />);

    expect(screen.getByText("₹250")).toBeInTheDocument();
  });

  // 8. Calculate delivery fee
  it("displays delivery fee of 25 when subtotal is below 700", () => {
    render(<Checkout />);

    expect(screen.getByText("₹25")).toBeInTheDocument();
  });

  // 9. Calculate total
  it("displays correct total amount", () => {
    render(<Checkout />);

    expect(screen.getByText("₹275")).toBeInTheDocument();
  });

  // 10. Place order button
  it("displays Place Order button", () => {
    render(<Checkout />);

    expect(
      screen.getByRole("button", { name: /place order/i }),
    ).toBeInTheDocument();
  });

  // 11. Submit order
  it("places an order successfully", () => {
    render(<Checkout />);

    fireEvent.change(screen.getByPlaceholderText("Full Name"), {
      target: { value: "Test User" },
    });

    fireEvent.change(screen.getByPlaceholderText("Email Address"), {
      target: { value: "test@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Phone Number"), {
      target: { value: "9876543210" },
    });

    fireEvent.change(screen.getByPlaceholderText("Delivery Address"), {
      target: { value: "Hyderabad" },
    });

    fireEvent.change(screen.getByPlaceholderText("Pincode"), {
      target: { value: "500001" },
    });

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "UPI" },
    });

    fireEvent.click(screen.getByRole("button", { name: /place order/i }));

    expect(mockPlaceOrder).toHaveBeenCalledWith({
      name: "Test User",
      email: "test@gmail.com",
      phone: "9876543210",
      address: "Hyderabad",
      pincode: "500001",
      payment: "UPI",
      subtotal: 250,
      deliveryFee: 25,
      total: 275,
    });

    expect(window.alert).toHaveBeenCalledWith(
      "Your order has been placed successfully!",
    );

    expect(mockNavigate).toHaveBeenCalledWith("/orders");
  });

  // 12. Empty cart message
  it("displays empty cart message when cart is empty", () => {
    mockUseCart.mockReturnValue({
      cart: [],
      placeOrder: mockPlaceOrder,
    });

    render(<Checkout />);

    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
  });

  // 13. Disable Place Order button
  it("disables Place Order button when cart is empty", () => {
    mockUseCart.mockReturnValue({
      cart: [],
      placeOrder: mockPlaceOrder,
    });

    render(<Checkout />);

    expect(screen.getByRole("button", { name: /place order/i })).toBeDisabled();
  });

  // 14. Back to Cart button
  it("navigates to cart when Back to Cart is clicked", () => {
    render(<Checkout />);

    fireEvent.click(screen.getByRole("button", { name: /back to cart/i }));

    expect(mockNavigate).toHaveBeenCalledWith("/cart");
  });

  // 15. Empty cart submission
  it("shows alert and navigates to products when empty cart is submitted", () => {
    mockUseCart.mockReturnValue({
      cart: [],
      placeOrder: mockPlaceOrder,
    });

    render(<Checkout />);

    // Directly submit the form to test the empty-cart guard.
    const form = document.querySelector("form");

    fireEvent.submit(form);

    expect(window.alert).toHaveBeenCalledWith("Your cart is empty!");
    expect(mockNavigate).toHaveBeenCalledWith("/products");
    expect(mockPlaceOrder).not.toHaveBeenCalled();
  });

  // 16. Failed order
  it("shows error when placeOrder returns null", () => {
    mockPlaceOrder.mockReturnValue(null);

    render(<Checkout />);

    fireEvent.change(screen.getByPlaceholderText("Full Name"), {
      target: { value: "Test User" },
    });

    fireEvent.change(screen.getByPlaceholderText("Email Address"), {
      target: { value: "test@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Phone Number"), {
      target: { value: "9876543210" },
    });

    fireEvent.change(screen.getByPlaceholderText("Delivery Address"), {
      target: { value: "Hyderabad" },
    });

    fireEvent.change(screen.getByPlaceholderText("Pincode"), {
      target: { value: "500001" },
    });

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "UPI" },
    });

    fireEvent.click(screen.getByRole("button", { name: /place order/i }));

    expect(window.alert).toHaveBeenCalledWith(
      "Unable to place order. Please try again.",
    );

    expect(mockNavigate).not.toHaveBeenCalledWith("/orders");
  });

  // 17. Free delivery
  it("displays free delivery when subtotal is 700 or more", () => {
    mockUseCart.mockReturnValue({
      cart: [{ id: 1, name: "Rice", price: 700, quantity: 1 }],
      placeOrder: vi.fn(),
    });

    render(<Checkout />);

    // Delivery fee should be zero.
    expect(screen.getByText("₹0")).toBeInTheDocument();

    // ₹700 appears three times: product price, subtotal and total.
    expect(screen.getAllByText("₹700")).toHaveLength(3);
  });
});
