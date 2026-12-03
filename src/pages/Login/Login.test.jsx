import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import Login from "./Login";
import { MemoryRouter } from "react-router-dom";

const { mockNavigate, mockUseLocation, mockAddToCart, mockAddToWishlist } =
  vi.hoisted(() => ({
    mockNavigate: vi.fn(),
    mockUseLocation: vi.fn(),
    mockAddToCart: vi.fn(),
    mockAddToWishlist: vi.fn(),
  }));

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => mockUseLocation(),
  };
});

vi.mock("../../context/CartContext", () => ({
  useCart: () => ({
    addToCart: mockAddToCart,
    addToWishlist: mockAddToWishlist,
  }),
}));

describe("Login Component Tests", () => {
  const validEmail = "test@gmail.com";
  const validPassword = "Password123";

  beforeEach(() => {
    localStorage.clear();

    mockNavigate.mockClear();
    mockAddToCart.mockClear();
    mockAddToWishlist.mockClear();

    mockUseLocation.mockReturnValue({
      state: null,
    });

    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  const renderLogin = () =>
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>,
    );

  const fillLoginForm = (email = validEmail, password = validPassword) => {
    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: email },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: password },
    });
  };

  const submitForm = () => {
    fireEvent.submit(
      screen.getByRole("button", { name: "Login" }).closest("form"),
    );
  };

  it("renders Login component", () => {
    renderLogin();

    expect(screen.getByText("Welcome Back!")).toBeInTheDocument();
  });

  it("displays Daily Mart heading", () => {
    renderLogin();

    expect(
      screen.getByRole("heading", { name: "🛒 Daily Mart" }),
    ).toBeInTheDocument();
  });

  it("displays login description", () => {
    renderLogin();

    expect(screen.getByText("Login to continue shopping")).toBeInTheDocument();
  });

  it("renders email input", () => {
    renderLogin();

    expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
  });

  it("renders password input", () => {
    renderLogin();

    expect(
      screen.getByPlaceholderText("Enter your password"),
    ).toBeInTheDocument();
  });

  it("renders Login button", () => {
    renderLogin();

    expect(screen.getByRole("button", { name: "Login" })).toBeInTheDocument();
  });

  it("renders Forgot Password link", () => {
    renderLogin();

    expect(
      screen.getByRole("link", { name: "Forgot Password?" }),
    ).toHaveAttribute("href", "/forgot-password");
  });

  it("renders Register link", () => {
    renderLogin();

    expect(screen.getByRole("link", { name: "Register" })).toHaveAttribute(
      "href",
      "/register",
    );
  });

  it("renders Back to Home link", () => {
    renderLogin();

    expect(screen.getByRole("link", { name: "Back to Home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("makes email field required", () => {
    renderLogin();

    expect(screen.getByPlaceholderText("Enter your email")).toBeRequired();
  });

  it("makes password field required", () => {
    renderLogin();

    expect(screen.getByPlaceholderText("Enter your password")).toBeRequired();
  });

  it("updates email field when user types", () => {
    renderLogin();

    const emailInput = screen.getByPlaceholderText("Enter your email");

    fireEvent.change(emailInput, {
      target: { value: validEmail },
    });

    expect(emailInput).toHaveValue(validEmail);
  });

  it("updates password field when user types", () => {
    renderLogin();

    const passwordInput = screen.getByPlaceholderText("Enter your password");

    fireEvent.change(passwordInput, {
      target: { value: validPassword },
    });

    expect(passwordInput).toHaveValue(validPassword);
  });

  it("shows alert when email and password are empty", () => {
    renderLogin();

    submitForm();

    expect(window.alert).toHaveBeenCalledWith("Please enter all details");
  });

  it("shows alert when password is invalid", () => {
    renderLogin();

    fillLoginForm(validEmail, "password123");
    submitForm();

    expect(window.alert).toHaveBeenCalledWith(
      "Password must be at least 8 characters, start with a capital letter, and contain at least one number.",
    );

    expect(localStorage.getItem("isLoggedIn")).toBeNull();
  });

  it("successfully logs in with valid details", () => {
    renderLogin();

    fillLoginForm();
    submitForm();

    expect(localStorage.getItem("isLoggedIn")).toBe("true");
    expect(localStorage.getItem("userEmail")).toBe(validEmail);
  });

  it("saves username from email when username is not already saved", () => {
    renderLogin();

    fillLoginForm();
    submitForm();

    expect(localStorage.getItem("userName")).toBe("test");
  });

  it("keeps existing username after login", () => {
    localStorage.setItem("userName", "Existing User");

    renderLogin();

    fillLoginForm();
    submitForm();

    expect(localStorage.getItem("userName")).toBe("Existing User");
  });

  it("displays successful login alert", () => {
    renderLogin();

    fillLoginForm();
    submitForm();

    expect(window.alert).toHaveBeenCalledWith("Login successful!");
  });

  it("navigates to products after normal login", () => {
    renderLogin();

    fillLoginForm();
    submitForm();

    expect(mockNavigate).toHaveBeenCalledWith("/products", {
      replace: true,
    });
  });

  it("redirects to the requested page after login", () => {
    mockUseLocation.mockReturnValue({
      state: {
        from: {
          pathname: "/orders",
        },
      },
    });

    renderLogin();

    fillLoginForm();
    submitForm();

    expect(mockNavigate).toHaveBeenCalledWith("/orders", {
      replace: true,
    });
  });

  it("adds product to cart after login", () => {
    const product = {
      id: 1,
      name: "Apple",
      price: 100,
    };

    mockUseLocation.mockReturnValue({
      state: {
        action: "cart",
        product,
      },
    });

    renderLogin();

    fillLoginForm();
    submitForm();

    expect(mockAddToCart).toHaveBeenCalledWith(product);

    expect(mockNavigate).toHaveBeenCalledWith("/cart", {
      replace: true,
    });
  });

  it("adds product to wishlist after login", () => {
    const product = {
      id: 2,
      name: "Milk",
      price: 50,
    };

    mockUseLocation.mockReturnValue({
      state: {
        action: "wishlist",
        product,
      },
    });

    renderLogin();

    fillLoginForm();
    submitForm();

    expect(mockAddToWishlist).toHaveBeenCalledWith(product);

    expect(mockNavigate).toHaveBeenCalledWith("/wishlist", {
      replace: true,
    });
  });

  it("dispatches authChanged event after successful login", () => {
    const dispatchSpy = vi.spyOn(window, "dispatchEvent");

    renderLogin();

    fillLoginForm();
    submitForm();

    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "authChanged",
      }),
    );
  });
});
