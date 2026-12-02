import "@testing-library/jest-dom/vitest";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Footer from "./Footer";

afterEach(() => {
  cleanup();
});

const renderFooter = () => {
  return render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>,
  );
};

describe("Daily Mart Footer Component Testing", () => {
  // Test 1: Footer brand name
  it("should display Daily Mart brand name", () => {
    renderFooter();

    expect(screen.getByText("DAILY MART")).toBeInTheDocument();
  });

  // Test 2: Customer service heading
  it("should display Customer Service heading", () => {
    renderFooter();

    expect(screen.getByText("CUSTOMER SERVICE")).toBeInTheDocument();
  });

  // Test 3: Categories heading
  it("should display Popular Categories heading", () => {
    renderFooter();

    expect(screen.getByText("POPULAR CATEGORIES")).toBeInTheDocument();
  });

  // Test 4: Newsletter heading
  it("should display Newsletter heading", () => {
    renderFooter();

    expect(screen.getByText("NEWSLETTER")).toBeInTheDocument();
  });

  // Test 5: My Orders link
  it("should display My Orders link", () => {
    renderFooter();

    expect(screen.getByRole("link", { name: "My Orders" })).toHaveAttribute(
      "href",
      "/orders",
    );
  });

  // Test 6: Track Your Order link
  it("should display Track Your Order link", () => {
    renderFooter();

    expect(
      screen.getByRole("link", { name: "Track Your Order" }),
    ).toHaveAttribute("href", "/track-order");
  });

  // Test 7: Contact Us link
  it("should display Contact Us link", () => {
    renderFooter();

    expect(screen.getByRole("link", { name: "Contact Us" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  // Test 8: Fresh Fruits link
  it("should display Fresh Fruits category", () => {
    renderFooter();

    expect(screen.getByRole("link", { name: "Fresh Fruits" })).toHaveAttribute(
      "href",
      "/categories",
    );
  });

  // Test 9: Social media icons
  it("should display social media links", () => {
    renderFooter();

    expect(screen.getByRole("link", { name: "Facebook" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Instagram" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Twitter" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "YouTube" })).toBeInTheDocument();
  });

  // Test 10: Newsletter email input
  it("should display newsletter email input", () => {
    renderFooter();

    expect(
      screen.getByRole("textbox", { name: "Email address" }),
    ).toBeInTheDocument();
  });

  // Test 11: Newsletter subscribe button
  it("should display Subscribe button", () => {
    renderFooter();

    expect(
      screen.getByRole("button", { name: "SUBSCRIBE" }),
    ).toBeInTheDocument();
  });

  // Test 12: Newsletter subscription
  it("should display success message after subscribing", () => {
    renderFooter();

    const emailInput = screen.getByRole("textbox", {
      name: "Email address",
    });

    fireEvent.change(emailInput, {
      target: { value: "test@gmail.com" },
    });

    fireEvent.click(screen.getByRole("button", { name: "SUBSCRIBE" }));

    expect(screen.getByText("Thank you for subscribing!")).toBeInTheDocument();

    expect(emailInput).toHaveValue("");
  });

  // Test 13: Payment methods
  it("should display payment methods", () => {
    renderFooter();

    expect(screen.getByText("VISA")).toBeInTheDocument();
    expect(screen.getByText("MC")).toBeInTheDocument();
    expect(screen.getByText("UPI")).toBeInTheDocument();
    expect(screen.getByText("COD")).toBeInTheDocument();
  });

  // Test 14: Copyright text
  it("should display copyright information", () => {
    renderFooter();

    expect(
      screen.getByText(
        `© ${new Date().getFullYear()} DAILY MART. ALL RIGHTS RESERVED.`,
      ),
    ).toBeInTheDocument();
  });
});
