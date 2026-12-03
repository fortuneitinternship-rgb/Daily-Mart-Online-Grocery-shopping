import "@testing-library/jest-dom/vitest";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import About from "./pages/About/About";

// Clean up after every test
afterEach(() => {
  cleanup();
});

describe("About Component Testing", () => {
  it("should render About component without crashing", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: "About Daily Mart" }),
    ).toBeInTheDocument();
  });

  it("should display the main description", () => {
    render(<About />);

    expect(
      screen.getByText("Your trusted partner for everyday grocery shopping."),
    ).toBeInTheDocument();
  });

  it("should display the welcome heading", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: "Welcome to Daily Mart!" }),
    ).toBeInTheDocument();
  });

  it("should display the About content", () => {
    render(<About />);

    expect(
      screen.getByText(/Daily Mart is an online grocery shopping platform/i),
    ).toBeInTheDocument();
  });

  it("should display Why Choose Daily Mart heading", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: "Why Choose Daily Mart?" }),
    ).toBeInTheDocument();
  });

  it("should display Quality Products service", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: "Quality Products" }),
    ).toBeInTheDocument();
  });

  it("should display Affordable Prices service", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: "Affordable Prices" }),
    ).toBeInTheDocument();
  });

  it("should display Convenient Shopping service", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: "Convenient Shopping" }),
    ).toBeInTheDocument();
  });

  it("should display the grocery image", () => {
    render(<About />);

    const image = screen.getByAltText("Fresh groceries");

    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute(
      "src",
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800",
    );
  });

  it("should display three service cards", () => {
    render(<About />);

    const services = [
      "Quality Products",
      "Affordable Prices",
      "Convenient Shopping",
    ];

    services.forEach((service) => {
      expect(
        screen.getByRole("heading", { name: service }),
      ).toBeInTheDocument();
    });
  });
});
