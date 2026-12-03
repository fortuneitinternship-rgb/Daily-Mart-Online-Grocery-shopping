import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import OrderTracking from "./OrderTracking";

const { mockNavigate, mockUseParams } = vi.hoisted(() => ({
  mockNavigate: vi.fn(),
  mockUseParams: vi.fn(),
}));

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => mockUseParams(),
  };
});

describe("OrderTracking Component Tests", () => {
  const sampleOrder = {
    id: "DM123",
    trackingStep: 2,
    total: 250,
    payment: "UPI",
    status: "Shipped",
  };

  const renderTracking = () =>
    render(
      <MemoryRouter>
        <OrderTracking />
      </MemoryRouter>,
    );

  beforeEach(() => {
    localStorage.clear();

    mockNavigate.mockClear();
    mockUseParams.mockReturnValue({ id: "DM123" });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders Track Your Order heading", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(
      screen.getByRole("heading", { name: "Track Your Order" }),
    ).toBeInTheDocument();
  });

  it("displays the correct order ID", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(screen.getByText("Order ID: #DM123")).toBeInTheDocument();
  });

  it("displays Delivery Progress heading", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(
      screen.getByRole("heading", { name: "Delivery Progress" }),
    ).toBeInTheDocument();
  });

  it("displays Order Placed step", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(screen.getByText("Order Placed")).toBeInTheDocument();
  });

  it("displays Order Confirmed step", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(screen.getByText("Order Confirmed")).toBeInTheDocument();
  });

  it("displays Shipped step", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(
      screen.getByRole("heading", { name: "Shipped" }),
    ).toBeInTheDocument();
  });
  it("displays Out for Delivery step", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(screen.getByText("Out for Delivery")).toBeInTheDocument();
  });

  it("displays Delivered step", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(screen.getByText("Delivered")).toBeInTheDocument();
  });

  it("displays Current Status for the active tracking step", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(screen.getByText("Current Status")).toBeInTheDocument();
  });

  it("displays completed check marks for previous steps", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    const completedSteps = document.querySelectorAll(
      ".tracking-step.completed",
    );

    expect(completedSteps).toHaveLength(3);
  });

  it("displays the correct number for the next tracking step", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    const trackingSteps = document.querySelectorAll(".tracking-step");

    expect(trackingSteps[3]).toHaveTextContent("4");
  });

  it("displays the order total", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(screen.getByText("Order Total: ₹250")).toBeInTheDocument();
  });

  it("displays payment method", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(screen.getByText("Payment Method: UPI")).toBeInTheDocument();
  });

  it("displays order status", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(
      screen.getByText("Shipped", { selector: "strong" }),
    ).toBeInTheDocument();
  });

  it("renders Back to My Orders button", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    expect(
      screen.getByRole("button", { name: "Back to My Orders" }),
    ).toBeInTheDocument();
  });

  it("navigates to orders page when Back to My Orders is clicked", () => {
    localStorage.setItem("orders", JSON.stringify([sampleOrder]));

    renderTracking();

    fireEvent.click(screen.getByRole("button", { name: "Back to My Orders" }));

    expect(mockNavigate).toHaveBeenCalledWith("/orders");
  });

  it("displays Order Not Found when order does not exist", () => {
    localStorage.setItem("orders", JSON.stringify([]));

    renderTracking();

    expect(
      screen.getByRole("heading", { name: "Order Not Found" }),
    ).toBeInTheDocument();
  });

  it("finds an order using its string ID", () => {
    localStorage.setItem(
      "orders",
      JSON.stringify([{ ...sampleOrder, id: 123 }]),
    );

    mockUseParams.mockReturnValue({ id: "123" });

    renderTracking();

    expect(screen.getByText("Order ID: #123")).toBeInTheDocument();
  });

  it("displays the first tracking step as current when trackingStep is zero", () => {
    localStorage.setItem(
      "orders",
      JSON.stringify([{ ...sampleOrder, trackingStep: 0 }]),
    );

    renderTracking();

    expect(screen.getByText("Current Status")).toBeInTheDocument();

    const completedSteps = document.querySelectorAll(
      ".tracking-step.completed",
    );

    expect(completedSteps).toHaveLength(1);
  });

  it("displays all steps as completed when order is delivered", () => {
    localStorage.setItem(
      "orders",
      JSON.stringify([
        { ...sampleOrder, trackingStep: 4, status: "Delivered" },
      ]),
    );

    renderTracking();

    const completedSteps = document.querySelectorAll(
      ".tracking-step.completed",
    );

    expect(completedSteps).toHaveLength(5);
    expect(
      screen.getByText("Delivered", { selector: "strong" }),
    ).toBeInTheDocument();
  });
});
