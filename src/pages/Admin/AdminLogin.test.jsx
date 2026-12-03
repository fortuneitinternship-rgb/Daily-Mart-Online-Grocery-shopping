import "@testing-library/jest-dom/vitest";

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import AdminLogin from "./AdminLogin";

// MOCK NAVIGATION
const { mockNavigate } = vi.hoisted(() => ({
  mockNavigate: vi.fn(),
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// RENDER COMPONENT
function renderAdminLogin() {
  return render(
    <MemoryRouter initialEntries={["/admin/login"]}>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<h1>Admin Dashboard</h1>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("AdminLogin Component", () => {
  beforeEach(() => {
    localStorage.clear();
    mockNavigate.mockClear();
  });

  afterEach(() => {
    cleanup();
  });

  // BASIC RENDER TESTS

  it("renders Admin Login component", () => {
    renderAdminLogin();

    expect(
      screen.getByRole("heading", { name: "Admin Login" }),
    ).toBeInTheDocument();
  });

  it("displays Daily Mart heading", () => {
    renderAdminLogin();

    expect(
      screen.getByRole("heading", { name: "Daily Mart" }),
    ).toBeInTheDocument();
  });

  it("displays Welcome Back heading", () => {
    renderAdminLogin();

    expect(
      screen.getByRole("heading", { name: "Welcome Back!" }),
    ).toBeInTheDocument();
  });

  it("displays login subtitle", () => {
    renderAdminLogin();

    expect(
      screen.getByText("Sign in to access your dashboard"),
    ).toBeInTheDocument();
  });

  it("displays security message", () => {
    renderAdminLogin();

    expect(screen.getByText("Secure Admin Access")).toBeInTheDocument();
  });

  it("displays login button", () => {
    renderAdminLogin();

    expect(
      screen.getByRole("button", { name: /Login to Dashboard/i }),
    ).toBeInTheDocument();
  });

  // INPUT TESTS

  it("accepts email input", () => {
    renderAdminLogin();

    const emailInput = screen.getByPlaceholderText("Enter your email");

    fireEvent.change(emailInput, {
      target: { value: "admin@gmail.com" },
    });

    expect(emailInput).toHaveValue("admin@gmail.com");
  });

  it("accepts password input", () => {
    renderAdminLogin();

    const passwordInput = screen.getByPlaceholderText("Enter your password");

    fireEvent.change(passwordInput, {
      target: { value: "Admin@123" },
    });

    expect(passwordInput).toHaveValue("Admin@123");
  });

  // PASSWORD VISIBILITY TESTS

  it("hides password by default", () => {
    renderAdminLogin();

    const passwordInput = screen.getByPlaceholderText("Enter your password");

    expect(passwordInput).toHaveAttribute("type", "password");
  });

  it("shows password when eye icon is clicked", () => {
    renderAdminLogin();

    const passwordInput = screen.getByPlaceholderText("Enter your password");

    const toggleButton = document.querySelector(".password-toggle");

    fireEvent.click(toggleButton);

    expect(passwordInput).toHaveAttribute("type", "text");
  });

  it("hides password again when eye icon is clicked twice", () => {
    renderAdminLogin();

    const passwordInput = screen.getByPlaceholderText("Enter your password");

    const toggleButton = document.querySelector(".password-toggle");

    fireEvent.click(toggleButton);
    fireEvent.click(document.querySelector(".password-toggle"));

    expect(passwordInput).toHaveAttribute("type", "password");
  });

  // EMPTY FIELD TESTS

  it("shows error when both fields are empty", () => {
    renderAdminLogin();

    fireEvent.click(
      screen.getByRole("button", { name: /Login to Dashboard/i }),
    );

    expect(
      screen.getByText("Please enter your email and password."),
    ).toBeInTheDocument();
  });

  it("shows error when email is empty", () => {
    renderAdminLogin();

    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "Admin@123" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Login to Dashboard/i }),
    );

    expect(
      screen.getByText("Please enter your email and password."),
    ).toBeInTheDocument();
  });

  it("shows error when password is empty", () => {
    renderAdminLogin();

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "admin@gmail.com" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Login to Dashboard/i }),
    );

    expect(
      screen.getByText("Please enter your email and password."),
    ).toBeInTheDocument();
  });

  // INVALID LOGIN TESTS

  it("shows error for invalid email", () => {
    renderAdminLogin();

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "wrong@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "Admin@123" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Login to Dashboard/i }),
    );

    expect(
      screen.getByText("Invalid email or password. Please try again."),
    ).toBeInTheDocument();

    expect(localStorage.getItem("adminLoggedIn")).toBeNull();
  });

  it("shows error for invalid password", () => {
    renderAdminLogin();

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "hemalathadamuluri@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "WrongPassword" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Login to Dashboard/i }),
    );

    expect(
      screen.getByText("Invalid email or password. Please try again."),
    ).toBeInTheDocument();
  });

  // SUCCESSFUL LOGIN TESTS

  it("logs in successfully with correct credentials", () => {
    renderAdminLogin();

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "hemalathadamuluri@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "Admin@123" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Login to Dashboard/i }),
    );

    expect(localStorage.getItem("adminLoggedIn")).toBe("true");
    expect(localStorage.getItem("adminName")).toBe("Admin");

    expect(mockNavigate).toHaveBeenCalledWith("/admin", {
      replace: true,
    });
  });

  it("accepts uppercase email because email comparison is case-insensitive", () => {
    renderAdminLogin();

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "HEMALATHADAMULURI@GMAIL.COM" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "Admin@123" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Login to Dashboard/i }),
    );

    expect(localStorage.getItem("adminLoggedIn")).toBe("true");
  });

  // ERROR CLEARING TESTS

  it("clears error when email is changed", () => {
    renderAdminLogin();

    fireEvent.click(
      screen.getByRole("button", { name: /Login to Dashboard/i }),
    );

    expect(
      screen.getByText("Please enter your email and password."),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "admin@gmail.com" },
    });

    expect(
      screen.queryByText("Please enter your email and password."),
    ).not.toBeInTheDocument();
  });

  it("clears error when password is changed", () => {
    renderAdminLogin();

    fireEvent.click(
      screen.getByRole("button", { name: /Login to Dashboard/i }),
    );

    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "Admin@123" },
    });

    expect(
      screen.queryByText("Please enter your email and password."),
    ).not.toBeInTheDocument();
  });

  // FOOTER TEST

  it("displays copyright text", () => {
    renderAdminLogin();

    expect(
      screen.getByText("© 2026 Daily Mart. All rights reserved."),
    ).toBeInTheDocument();
  });
});
