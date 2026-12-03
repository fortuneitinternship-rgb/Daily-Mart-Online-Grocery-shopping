import "@testing-library/jest-dom/vitest";

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  cleanup,
  within,
} from "@testing-library/react";
import { MemoryRouter, Routes, Route, useLocation } from "react-router-dom";

import Admin from "./Admin";
import productsData from "../../data/products";

// MOCK CART CONTEXT
const { mockUseCart } = vi.hoisted(() => ({
  mockUseCart: vi.fn(),
}));

vi.mock("../../context/CartContext", () => ({
  useCart: mockUseCart,
}));

// SAMPLE ORDER
const sampleOrders = [
  {
    id: "DM1001",
    date: "2026-12-02T10:00:00.000Z",
    customer: {
      name: "Test Customer",
      email: "test@gmail.com",
      phone: "9876543210",
    },
    amount: 500,
    total: 500,
    payment: "UPI",
    status: "Pending",
  },
];

const mockUpdateOrderStatus = vi.fn();

function LocationDisplay() {
  const location = useLocation();

  return <p data-testid="current-location">{location.pathname}</p>;
}

// RENDER ADMIN COMPONENT
function renderAdmin() {
  return render(
    <MemoryRouter initialEntries={["/admin"]}>
      <Routes>
        <Route
          path="/admin"
          element={
            <>
              <Admin />
              <LocationDisplay />
            </>
          }
        />

        <Route path="/admin/login" element={<h1>Admin Login Page</h1>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("Admin Component", () => {
  beforeEach(() => {
    localStorage.clear();

    localStorage.setItem("adminLoggedIn", "true");
    localStorage.setItem("adminName", "Test Admin");

    mockUseCart.mockReturnValue({
      orders: [],
      updateOrderStatus: mockUpdateOrderStatus,
    });

    mockUpdateOrderStatus.mockClear();

    vi.spyOn(window, "alert").mockImplementation(() => {});
    vi.spyOn(window, "confirm").mockReturnValue(true);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  // DASHBOARD TESTS

  it("renders the Admin component", () => {
    renderAdmin();

    expect(screen.getByText("Daily Mart")).toBeInTheDocument();
  });

  it("displays the admin name", () => {
    renderAdmin();

    expect(screen.getAllByText("Test Admin").length).toBeGreaterThan(0);
  });

  it("displays the Dashboard heading", () => {
    renderAdmin();

    expect(
      screen.getByRole("heading", { name: "Dashboard" }),
    ).toBeInTheDocument();
  });

  it("displays total products", () => {
    renderAdmin();

    expect(screen.getByText("Total Products")).toBeInTheDocument();
    expect(screen.getByText(productsData.length)).toBeInTheDocument();
  });

  it("displays total orders as zero when there are no orders", () => {
    renderAdmin();

    expect(screen.getByText("Total Orders")).toBeInTheDocument();
    expect(screen.getByText("Customer orders")).toBeInTheDocument();
  });

  it("displays weekly sales by default", () => {
    renderAdmin();

    expect(screen.getByText("Sales Analytics")).toBeInTheDocument();
    expect(screen.getByText("Mon")).toBeInTheDocument();
    expect(screen.getByText("Sun")).toBeInTheDocument();
  });

  it("changes sales chart to monthly", () => {
    renderAdmin();

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "monthly" },
    });

    expect(screen.getByText("Jan")).toBeInTheDocument();
    expect(screen.getByText("Dec")).toBeInTheDocument();
  });

  it("displays top selling products", () => {
    renderAdmin();

    expect(screen.getByText("Top Selling Products")).toBeInTheDocument();
  });

  // SIDEBAR TESTS

  it("navigates to Products page", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Products" }));

    expect(
      screen.getByRole("heading", { name: "Product Management" }),
    ).toBeInTheDocument();
  });

  it("navigates to Categories page", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Categories" }));

    expect(
      screen.getByRole("heading", { name: "Product Categories" }),
    ).toBeInTheDocument();
  });

  it("navigates to Orders page", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Orders" }));

    expect(
      screen.getByRole("heading", { name: "Order Management" }),
    ).toBeInTheDocument();
  });

  it("navigates to Customers page", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Customers" }));

    expect(
      screen.getByRole("heading", { name: "Customer Management" }),
    ).toBeInTheDocument();
  });

  it("navigates to Settings page", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Settings" }));

    expect(
      screen.getByRole("heading", { name: "Admin Settings" }),
    ).toBeInTheDocument();
  });

  // PRODUCT TESTS

  it("displays product management table", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Products" }));

    expect(screen.getByText("Product Management")).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Search products..."),
    ).toBeInTheDocument();
  });

  it("opens the add product form", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Products" }));

    fireEvent.click(screen.getByRole("button", { name: "+ Add Product" }));

    expect(screen.getByText("Add New Product")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Save Product" }),
    ).toBeInTheDocument();
  });

  it("adds a new product", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Products" }));
    fireEvent.click(screen.getByRole("button", { name: "+ Add Product" }));

    fireEvent.change(screen.getByPlaceholderText("Product Name"), {
      target: { value: "Test Apple" },
    });

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Fruits" },
    });

    fireEvent.change(screen.getByPlaceholderText("Selling Price"), {
      target: { value: "100" },
    });

    fireEvent.change(screen.getByPlaceholderText("Original Price"), {
      target: { value: "120" },
    });

    fireEvent.change(screen.getByPlaceholderText("Rating (0-5)"), {
      target: { value: "4.5" },
    });

    fireEvent.change(
      screen.getByPlaceholderText("Discount (Example: 20% OFF)"),
      {
        target: { value: "20% OFF" },
      },
    );

    fireEvent.change(screen.getByPlaceholderText("Product Image URL"), {
      target: { value: "apple.jpg" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Save Product" }));

    expect(screen.getByText("Test Apple")).toBeInTheDocument();

    expect(window.alert).toHaveBeenCalledWith("Product added!");

    const savedProducts = JSON.parse(localStorage.getItem("adminProducts"));

    expect(savedProducts).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          name: "Test Apple",
          category: "Fruits",
          price: 100,
        }),
      ]),
    );
  });

  it("searches for products", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Products" }));

    const searchInput = screen.getByPlaceholderText("Search products...");

    fireEvent.change(searchInput, {
      target: { value: "Potato Chips" },
    });

    expect(screen.getByText("Potato Chips")).toBeInTheDocument();
  });

  it("displays no products found for an invalid search", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Products" }));

    fireEvent.change(screen.getByPlaceholderText("Search products..."), {
      target: { value: "Invalid Product Name" },
    });

    expect(screen.getByText("No products found.")).toBeInTheDocument();
  });

  it("cancels the add product form", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Products" }));
    fireEvent.click(screen.getByRole("button", { name: "+ Add Product" }));

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(screen.queryByText("Add New Product")).not.toBeInTheDocument();
  });

  it("loads saved admin products from localStorage", () => {
    localStorage.setItem(
      "adminProducts",
      JSON.stringify([
        {
          id: 999,
          name: "Saved Product",
          category: "Fruits",
          price: 50,
          oldPrice: 60,
          rating: 4,
          image: "saved.jpg",
        },
      ]),
    );

    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Products" }));

    expect(screen.getByText("Saved Product")).toBeInTheDocument();
  });

  // CATEGORY TESTS

  it("displays product categories", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Categories" }));

    expect(screen.getByText("Product Categories")).toBeInTheDocument();

    expect(screen.getAllByText(/Products/).length).toBeGreaterThan(0);
  });

  // ORDER TESTS

  it("displays an empty orders message", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Orders" }));

    expect(screen.getByText("No customer orders yet.")).toBeInTheDocument();
  });

  it("displays customer orders", () => {
    mockUseCart.mockReturnValue({
      orders: sampleOrders,
      updateOrderStatus: mockUpdateOrderStatus,
    });

    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Orders" }));

    expect(screen.getByText("DM1001")).toBeInTheDocument();
    expect(screen.getByText("Test Customer")).toBeInTheDocument();
    expect(screen.getByText("UPI")).toBeInTheDocument();
  });

  it("updates an order status", () => {
    mockUseCart.mockReturnValue({
      orders: sampleOrders,
      updateOrderStatus: mockUpdateOrderStatus,
    });

    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Orders" }));

    const statusSelect = screen.getByDisplayValue("Pending");

    fireEvent.change(statusSelect, {
      target: { value: "Delivered" },
    });

    expect(mockUpdateOrderStatus).toHaveBeenCalledWith("DM1001", "Delivered");
  });

  // CUSTOMER TESTS

  it("displays customer details", () => {
    mockUseCart.mockReturnValue({
      orders: sampleOrders,
      updateOrderStatus: mockUpdateOrderStatus,
    });

    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Customers" }));

    expect(screen.getByText("Test Customer")).toBeInTheDocument();
    expect(screen.getByText("test@gmail.com")).toBeInTheDocument();
  });

  it("displays the correct customer order count", () => {
    mockUseCart.mockReturnValue({
      orders: sampleOrders,
      updateOrderStatus: mockUpdateOrderStatus,
    });

    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Customers" }));

    const customerRow = screen.getByText("test@gmail.com").closest("tr");

    const cells = within(customerRow).getAllByRole("cell");

    expect(cells[3]).toHaveTextContent("1");
  });

  // SETTINGS TESTS

  it("updates the admin name", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: "Settings" }));

    const nameInput = screen.getByDisplayValue("Test Admin");

    fireEvent.change(nameInput, {
      target: { value: "New Admin" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Save Changes" }));

    expect(localStorage.getItem("adminName")).toBe("New Admin");

    expect(window.alert).toHaveBeenCalledWith("Profile updated successfully!");
  });

  // LOGOUT TESTS

  it("logs out the admin when confirmed", () => {
    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    expect(localStorage.getItem("adminLoggedIn")).toBeNull();
    expect(localStorage.getItem("adminName")).toBeNull();

    expect(
      screen.getByRole("heading", { name: "Admin Login Page" }),
    ).toBeInTheDocument();
  });

  it("does not logout when confirmation is cancelled", () => {
    window.confirm.mockReturnValue(false);

    renderAdmin();

    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    expect(localStorage.getItem("adminLoggedIn")).toBe("true");
    expect(localStorage.getItem("adminName")).toBe("Test Admin");
  });
});
