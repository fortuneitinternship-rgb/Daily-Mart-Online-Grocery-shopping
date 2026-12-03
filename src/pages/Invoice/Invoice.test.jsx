import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import Invoice from "./Invoice";

const { mockUseCart, mockNavigate, mockUseParams } = vi.hoisted(() => ({
  mockUseCart: vi.fn(),
  mockNavigate: vi.fn(),
  mockUseParams: vi.fn(),
}));

vi.mock("../../context/CartContext", () => ({
  useCart: mockUseCart,
}));

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => mockUseParams(),
  };
});

const sampleOrder = {
  id: "DM123",
  date: "2026-12-03T10:00:00.000Z",
  customer: {
    name: "Test User",
    email: "test@gmail.com",
    phone: "9876543210",
    address: "Hyderabad",
  },
  items: [
    { id: 1, name: "Apple", price: 100, quantity: 2 },
    { id: 2, name: "Milk", price: 50, quantity: 1 },
  ],
  subtotal: 250,
  discount: 10,
  deliveryFee: 25,
  total: 265,
  payment: "UPI",
  status: "Pending",
};

describe("Invoice Component Tests", () => {
  beforeEach(() => {
    mockUseParams.mockReturnValue({ id: "DM123" });
    mockUseCart.mockReturnValue({
      orders: [{ ...sampleOrder }],
    });

    mockNavigate.mockClear();
    vi.spyOn(window, "print").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  // 1. Render invoice heading
  it("renders INVOICE heading", () => {
    render(<Invoice />);

    expect(
      screen.getByRole("heading", { name: "INVOICE" }),
    ).toBeInTheDocument();
  });

  // 2. Display Daily Mart name
  it("displays Daily Mart name", () => {
    render(<Invoice />);

    expect(
      screen.getByRole("heading", { name: "🛒 Daily Mart" }),
    ).toBeInTheDocument();
  });
  // 3. Display invoice number
  it("displays invoice number", () => {
    render(<Invoice />);

    expect(screen.getAllByText(/DM123/).length).toBeGreaterThan(0);
  });

  // 4. Display customer name
  it("displays customer name", () => {
    render(<Invoice />);

    expect(screen.getByText("Test User")).toBeInTheDocument();
  });

  // 5. Display customer email
  it("displays customer email", () => {
    render(<Invoice />);

    expect(screen.getByText("test@gmail.com")).toBeInTheDocument();
  });

  // 6. Display customer phone
  it("displays customer phone", () => {
    render(<Invoice />);

    expect(screen.getByText("9876543210")).toBeInTheDocument();
  });

  // 7. Display customer address
  it("displays customer address", () => {
    render(<Invoice />);

    expect(screen.getByText("Hyderabad")).toBeInTheDocument();
  });

  // 8. Display order status
  it("displays order status", () => {
    render(<Invoice />);

    expect(screen.getByText("Status: Pending")).toBeInTheDocument();
  });

  // 9. Display payment method
  it("displays payment method", () => {
    render(<Invoice />);

    expect(screen.getByText("Payment: UPI")).toBeInTheDocument();
  });

  // 10. Display Purchased Products heading
  it("displays Purchased Products heading", () => {
    render(<Invoice />);

    expect(
      screen.getByRole("heading", { name: "Purchased Products" }),
    ).toBeInTheDocument();
  });

  // 11. Display Apple product
  it("displays Apple product", () => {
    render(<Invoice />);

    expect(screen.getByText("Apple")).toBeInTheDocument();
  });

  // 12. Display Milk product
  it("displays Milk product", () => {
    render(<Invoice />);

    expect(screen.getByText("Milk")).toBeInTheDocument();
  });

  // 13. Display product quantities
  it("displays product quantities", () => {
    render(<Invoice />);

    const rows = screen.getAllByRole("row");

    expect(rows[1]).toHaveTextContent("Apple");
    expect(rows[1]).toHaveTextContent("2");

    expect(rows[2]).toHaveTextContent("Milk");
    expect(rows[2]).toHaveTextContent("1");
  });

  // 14. Display subtotal
  it("displays correct subtotal", () => {
    render(<Invoice />);

    expect(screen.getByText("₹250.00")).toBeInTheDocument();
  });

  // 15. Display discount
  it("displays correct discount", () => {
    render(<Invoice />);

    expect(screen.getByText("- ₹10.00")).toBeInTheDocument();
  });

  // 16. Display delivery charge
  it("displays correct delivery charge", () => {
    render(<Invoice />);

    expect(screen.getByText("₹25.00")).toBeInTheDocument();
  });

  // 17. Display grand total
  it("displays correct grand total", () => {
    render(<Invoice />);

    expect(screen.getByText("₹265.00")).toBeInTheDocument();
  });

  // 18. Navigate back to orders
  it("navigates to orders when Back to Orders is clicked", () => {
    render(<Invoice />);

    const backButtons = screen.getAllByRole("button", {
      name: /back to orders/i,
    });

    fireEvent.click(backButtons[0]);

    expect(mockNavigate).toHaveBeenCalledWith("/orders");
  });

  // 19. Print invoice
  it("calls window.print when Download Invoice / Print is clicked", () => {
    render(<Invoice />);

    fireEvent.click(
      screen.getByRole("button", {
        name: /download invoice \/ print/i,
      }),
    );

    expect(window.print).toHaveBeenCalledTimes(1);
  });

  // 20. Display invoice not found
  it("displays Invoice Not Found when order does not exist", () => {
    mockUseCart.mockReturnValue({
      orders: [],
    });

    render(<Invoice />);

    expect(
      screen.getByRole("heading", { name: "Invoice Not Found!" }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("We couldn't find this order."),
    ).toBeInTheDocument();
  });
});
