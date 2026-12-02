import "@testing-library/jest-dom/vitest";

import { describe, it, expect, afterEach, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import ProtectedAdminRoute from "./ProtectedAdminRoute";

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe("ProtectedAdminRoute Component Testing", () => {
  // Test 1: Redirect when admin is not logged in
  it("should redirect to admin login when admin is not logged in", () => {
    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/admin/login" element={<h1>Admin Login Page</h1>} />

          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin" element={<h1>Admin Dashboard</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Admin Login Page")).toBeInTheDocument();
  });

  // Test 2: Allow access when admin is logged in
  it("should allow access when admin is logged in", () => {
    localStorage.setItem("adminLoggedIn", "true");

    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/admin/login" element={<h1>Admin Login Page</h1>} />

          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin" element={<h1>Admin Dashboard</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Admin Dashboard")).toBeInTheDocument();
  });

  // Test 3: Protected dashboard should not display when logged out
  it("should not display admin dashboard when admin is logged out", () => {
    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/admin/login" element={<h1>Admin Login Page</h1>} />

          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin" element={<h1>Admin Dashboard</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.queryByText("Admin Dashboard")).not.toBeInTheDocument();
  });

  // Test 4: Redirect to correct admin login path
  it("should redirect to /admin/login", () => {
    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/admin/login" element={<h1>Admin Login Page</h1>} />

          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin" element={<h1>Admin Dashboard</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Admin Login Page")).toBeInTheDocument();
  });

  // Test 5: Allow admin dashboard access with valid login status
  it("should display dashboard when adminLoggedIn is true", () => {
    localStorage.setItem("adminLoggedIn", "true");

    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/admin/login" element={<h1>Admin Login Page</h1>} />

          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin" element={<h1>Welcome Admin</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Welcome Admin")).toBeInTheDocument();
  });

  // Test 6: Reject invalid login status
  it("should redirect when adminLoggedIn is false", () => {
    localStorage.setItem("adminLoggedIn", "false");

    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/admin/login" element={<h1>Admin Login Page</h1>} />

          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin" element={<h1>Admin Dashboard</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Admin Login Page")).toBeInTheDocument();
  });
});
