import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Register from "./Register";

const renderRegister = () => {
  return render(
    <MemoryRouter initialEntries={["/register"]}>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<h1>Login Page</h1>} />
        <Route path="/" element={<h1>Home Page</h1>} />
      </Routes>
    </MemoryRouter>,
  );
};

const fillForm = (overrides = {}) => {
  const data = {
    name: "Test User",
    email: "test@gmail.com",
    phone: "9876543210",
    password: "Password123",
    confirmPassword: "Password123",
    ...overrides,
  };

  fireEvent.change(screen.getByPlaceholderText("Enter your full name"), {
    target: { value: data.name },
  });

  fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
    target: { value: data.email },
  });

  fireEvent.change(
    screen.getByPlaceholderText("Enter your 10-digit phone number"),
    { target: { value: data.phone } },
  );

  fireEvent.change(screen.getByPlaceholderText("Create your password"), {
    target: { value: data.password },
  });

  fireEvent.change(screen.getByPlaceholderText("Confirm your password"), {
    target: { value: data.confirmPassword },
  });
};

const submitForm = () => {
  fireEvent.submit(
    screen.getByRole("button", { name: "Create Account" }).closest("form"),
  );
};

describe("Register Component", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the registration page", () => {
    renderRegister();

    expect(
      screen.getByRole("heading", { name: "Create Account" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Daily Mart")).toBeInTheDocument();
  });

  it("renders all input fields", () => {
    renderRegister();

    expect(
      screen.getByPlaceholderText("Enter your full name"),
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Enter your 10-digit phone number"),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Create your password"),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Confirm your password"),
    ).toBeInTheDocument();
  });

  it("renders the password instruction", () => {
    renderRegister();

    expect(screen.getByText(/Minimum 8 characters/i)).toBeInTheDocument();
  });

  it("renders the Create Account button", () => {
    renderRegister();

    expect(
      screen.getByRole("button", { name: "Create Account" }),
    ).toBeInTheDocument();
  });

  it("renders the Login link", () => {
    renderRegister();

    expect(screen.getByRole("link", { name: "Login" })).toHaveAttribute(
      "href",
      "/login",
    );
  });

  it("renders the Back to Home link", () => {
    renderRegister();

    expect(screen.getByRole("link", { name: "Back to Home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("shows an error when fields are empty", () => {
    renderRegister();

    submitForm();

    expect(screen.getByText("Please fill in all fields.")).toBeInTheDocument();
  });

  it("shows an error for an invalid email", () => {
    renderRegister();
    fillForm({ email: "invalid-email" });

    submitForm();

    expect(
      screen.getByText("Please enter a valid email address."),
    ).toBeInTheDocument();
  });

  it("shows an error for an invalid phone number", () => {
    renderRegister();
    fillForm({ phone: "12345" });

    submitForm();

    expect(
      screen.getByText("Please enter a valid 10-digit phone number."),
    ).toBeInTheDocument();
  });

  it("shows an error when the password is shorter than 8 characters", () => {
    renderRegister();
    fillForm({ password: "Pass1", confirmPassword: "Pass1" });

    submitForm();

    expect(
      screen.getByText(/Password must contain at least 8 characters/i),
    ).toBeInTheDocument();
  });

  it("shows an error when the password does not start with a capital letter", () => {
    renderRegister();
    fillForm({ password: "password123", confirmPassword: "password123" });

    submitForm();

    expect(
      screen.getByText(/Password must contain at least 8 characters/i),
    ).toBeInTheDocument();
  });

  it("shows an error when the password does not contain a number", () => {
    renderRegister();
    fillForm({ password: "Password", confirmPassword: "Password" });

    submitForm();

    expect(
      screen.getByText(/Password must contain at least 8 characters/i),
    ).toBeInTheDocument();
  });

  it("shows an error when passwords do not match", () => {
    renderRegister();
    fillForm({ confirmPassword: "Different123" });

    submitForm();

    expect(screen.getByText("Passwords do not match.")).toBeInTheDocument();
  });

  it("saves the user name and email after successful registration", () => {
    renderRegister();
    fillForm();

    submitForm();

    expect(localStorage.getItem("userName")).toBe("Test User");
    expect(localStorage.getItem("userEmail")).toBe("test@gmail.com");
  });

  it("shows a success message after successful registration", () => {
    renderRegister();
    fillForm();

    submitForm();

    expect(screen.getByText("Registration successful!")).toBeInTheDocument();
  });

  it("navigates to the Login page after successful registration", () => {
    renderRegister();
    fillForm();

    submitForm();

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(
      screen.getByRole("heading", { name: "Login Page" }),
    ).toBeInTheDocument();
  });

  it("clears the validation message when the user changes an input", () => {
    renderRegister();

    submitForm();

    expect(screen.getByText("Please fill in all fields.")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("Enter your full name"), {
      target: { value: "Test User" },
    });

    expect(
      screen.queryByText("Please fill in all fields."),
    ).not.toBeInTheDocument();
  });
});
