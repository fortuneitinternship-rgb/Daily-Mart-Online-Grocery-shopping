import "@testing-library/jest-dom/vitest";

import { describe, it, expect, afterEach, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route, useLocation } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

beforeEach(() => {
  localStorage.clear();
});

// Component to display the current location
function LocationDisplay() {
  const location = useLocation();

  return <div>Current path: {location.pathname}</div>;
}

describe("ProtectedRoute Component Testing", () => {
  // Test 1: Redirect when user is not logged in
  it("should redirect to login when user is not logged in", () => {
    render(
      <MemoryRouter initialEntries={["/cart"]}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/cart" element={<h1>Cart Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  // Test 2: Allow access when user is logged in
  it("should allow access when user is logged in", () => {
    localStorage.setItem("isLoggedIn", "true");

    render(
      <MemoryRouter initialEntries={["/cart"]}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/cart" element={<h1>Cart Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Cart Page")).toBeInTheDocument();
  });

  // Test 3: Protected content should not be displayed
  it("should not display protected content when user is logged out", () => {
    render(
      <MemoryRouter initialEntries={["/orders"]}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/orders" element={<h1>Orders Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.queryByText("Orders Page")).not.toBeInTheDocument();
  });

  // Test 4: Preserve requested location in redirect state
  it("should preserve the requested page location when redirecting", () => {
    render(
      <MemoryRouter initialEntries={["/checkout"]}>
        <Routes>
          <Route
            path="/login"
            element={
              <>
                <h1>Login Page</h1>
                <LocationDisplay />
              </>
            }
          />

          <Route element={<ProtectedRoute />}>
            <Route path="/checkout" element={<h1>Checkout Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Login Page")).toBeInTheDocument();
    expect(screen.getByText("Current path: /login")).toBeInTheDocument();
  });

  // Test 5: Allow access to orders when logged in
  it("should allow access to orders page when logged in", () => {
    localStorage.setItem("isLoggedIn", "true");

    render(
      <MemoryRouter initialEntries={["/orders"]}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/orders" element={<h1>My Orders</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("My Orders")).toBeInTheDocument();
  });

  // Test 6: Allow access to wishlist when logged in
  it("should allow access to wishlist when logged in", () => {
    localStorage.setItem("isLoggedIn", "true");

    render(
      <MemoryRouter initialEntries={["/wishlist"]}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/wishlist" element={<h1>My Wishlist</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("My Wishlist")).toBeInTheDocument();
  });
});
