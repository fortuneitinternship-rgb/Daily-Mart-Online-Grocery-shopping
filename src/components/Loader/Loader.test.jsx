import "@testing-library/jest-dom/vitest";

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Loader from "./Loader";

afterEach(() => {
  cleanup();
});

describe("Loader Component Testing", () => {
  // Test 1: Loader should render
  it("should display the loader", () => {
    render(<Loader />);

    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  // Test 2: Default loading label
  it("should display default loading label", () => {
    render(<Loader />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  // Test 3: Custom loading label
  it("should display custom loading label", () => {
    render(<Loader label="Please wait..." />);

    expect(screen.getByText("Please wait...")).toBeInTheDocument();
  });

  // Test 4: Spinner should be present
  it("should display spinner", () => {
    const { container } = render(<Loader />);

    expect(container.querySelector(".spinner-border")).toBeInTheDocument();
  });

  // Test 5: Spinner should have success color
  it("should have success spinner styling", () => {
    const { container } = render(<Loader />);

    expect(container.querySelector(".spinner-border")).toHaveClass(
      "text-success",
    );
  });

  // Test 6: Loading label should be visually hidden
  it("should have visually hidden loading label", () => {
    render(<Loader />);

    expect(screen.getByText("Loading...")).toHaveClass("visually-hidden");
  });

  // Test 7: Spinner should be hidden from screen readers
  it("should hide spinner from screen readers", () => {
    const { container } = render(<Loader />);

    expect(container.querySelector(".spinner-border")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });
});
