import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Orders from "./Orders";

const { mockNavigate } = vi.hoisted(() => ({
  mockNavigate: vi.fn(),
}));

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Orders Component Tests", () => {
  const sampleOrders = [
    {
      id: "DM123",
      date: "2026-12-03",
      status: "Pending",
      items: [
        {
          id: 1,
          name: "Apple",
          image: "apple.jpg",
          price: 100,
          quantity: 2,
        },
        {
          id: 2,
          name: "Milk",
          image: "milk.jpg",
          price: 50,
          quantity: 1,
        },
      ],
      total: 250,
    },
  ];

  const renderOrders = () =>
    render(
      <MemoryRouter>
        <Orders />
      </MemoryRouter>,
    );

  beforeEach(() => {
    localStorage.clear();
    mockNavigate.mockClear();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders My Orders heading", () => {
    renderOrders();

    expect(
      screen.getByRole("heading", { name: "My Orders" }),
    ).toBeInTheDocument();
  });

  it("renders orders description", () => {
    renderOrders();

    expect(
      screen.getByText("View and manage your grocery orders."),
    ).toBeInTheDocument();
  });

  it("displays No Orders Yet when orders are empty", () => {
    renderOrders();

    expect(
      screen.getByRole("heading", { name: "No Orders Yet!" }),
    ).toBeInTheDocument();
  });

  it("displays empty orders message", () => {
    renderOrders();

    expect(
      screen.getByText("Your orders will appear here."),
    ).toBeInTheDocument();
  });

  it("renders Shop Now button when there are no orders", () => {
    renderOrders();

    expect(
      screen.getByRole("button", { name: "Shop Now" }),
    ).toBeInTheDocument();
  });

  it("navigates to products when Shop Now is clicked", () => {
    renderOrders();

    fireEvent.click(screen.getByRole("button", { name: "Shop Now" }));

    expect(mockNavigate).toHaveBeenCalledWith("/products");
  });

  it("displays orders from localStorage", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(screen.getByText("Order #DM123")).toBeInTheDocument();
  });

  it("displays order date", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(screen.getByText("2026-12-03")).toBeInTheDocument();
  });

  it("displays order status", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("displays Apple product", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(screen.getByText("Apple")).toBeInTheDocument();
  });

  it("displays Milk product", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(screen.getByText("Milk")).toBeInTheDocument();
  });

  it("displays product quantities", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(screen.getByText("Quantity: 2")).toBeInTheDocument();
    expect(screen.getByText("Quantity: 1")).toBeInTheDocument();
  });

  it("displays calculated product prices", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(screen.getByText("₹200")).toBeInTheDocument();
    expect(screen.getByText("₹50")).toBeInTheDocument();
  });

  it("displays order total", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(screen.getByText("Total: ₹250")).toBeInTheDocument();
  });

  it("displays Track Order button", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(
      screen.getByRole("button", { name: "Track Order" }),
    ).toBeInTheDocument();
  });

  it("navigates to tracking page when Track Order is clicked", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    fireEvent.click(screen.getByRole("button", { name: "Track Order" }));

    expect(mockNavigate).toHaveBeenCalledWith("/track-order/DM123");
  });

  it("displays View Invoice button", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(
      screen.getByRole("button", { name: /View Invoice/i }),
    ).toBeInTheDocument();
  });

  it("navigates to invoice page when View Invoice is clicked", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    fireEvent.click(screen.getByRole("button", { name: /View Invoice/i }));

    expect(mockNavigate).toHaveBeenCalledWith("/invoice/DM123");
  });

  it("displays product images with correct alt text", () => {
    localStorage.setItem("orders", JSON.stringify(sampleOrders));

    renderOrders();

    expect(screen.getByAltText("Apple")).toHaveAttribute("src", "apple.jpg");
    expect(screen.getByAltText("Milk")).toHaveAttribute("src", "milk.jpg");
  });

  it("displays multiple orders", () => {
    const multipleOrders = [
      ...sampleOrders,
      {
        ...sampleOrders[0],
        id: "DM456",
        status: "Delivered",
      },
    ];

    localStorage.setItem("orders", JSON.stringify(multipleOrders));

    renderOrders();

    expect(screen.getByText("Order #DM123")).toBeInTheDocument();
    expect(screen.getByText("Order #DM456")).toBeInTheDocument();
  });
});
