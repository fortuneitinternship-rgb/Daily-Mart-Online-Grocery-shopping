import { describe, it, expect, vi, afterEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  cleanup,
  act,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Carousel from "./Carousel";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Carousel Component", () => {
  // TEST 1: Check whether Carousel renders
  it("should render the carousel component", () => {
    render(
      <MemoryRouter>
        <Carousel />
      </MemoryRouter>,
    );

    expect(screen.getByText("Delicious Snacks")).toBeTruthy();
  });

  // TEST 2: Check first slide title
  it("should display the first slide title", () => {
    render(
      <MemoryRouter>
        <Carousel />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Delicious Snacks" }),
    ).toBeTruthy();
  });

  // TEST 3: Check subtitle
  it("should display the first slide subtitle", () => {
    render(
      <MemoryRouter>
        <Carousel />
      </MemoryRouter>,
    );

    expect(
      screen.getByText("Enjoy your favourite snacks at the best prices."),
    ).toBeTruthy();
  });

  // TEST 4: Check carousel image
  it("should display the correct first slide image", () => {
    render(
      <MemoryRouter>
        <Carousel />
      </MemoryRouter>,
    );

    const image = screen.getByAltText("Delicious Snacks");

    expect(image).toBeTruthy();
    expect(image.getAttribute("src")).toContain("unsplash.com");
  });

  // TEST 5: Check Shop Now link
  it("should display Shop Now button with correct link", () => {
    render(
      <MemoryRouter>
        <Carousel />
      </MemoryRouter>,
    );

    const shopButton = screen.getByRole("link", {
      name: "Shop Now",
    });

    expect(shopButton).toBeTruthy();
    expect(shopButton.getAttribute("href")).toBe("/products");
  });

  // TEST 6: Check next button
  it("should move to the next slide when next button is clicked", () => {
    render(
      <MemoryRouter>
        <Carousel />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByLabelText("Next slide"));

    expect(screen.getByText("Refreshing Cold Drinks")).toBeTruthy();
  });

  // TEST 7: Check previous button
  it("should move to the previous slide when previous button is clicked", () => {
    render(
      <MemoryRouter>
        <Carousel />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByLabelText("Previous slide"));

    expect(screen.getByText("Quality Wheat Flour")).toBeTruthy();
  });

  // TEST 8: Check slide indicator
  it("should change slide when an indicator is clicked", () => {
    render(
      <MemoryRouter>
        <Carousel />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByLabelText("Go to Fresh Milk"));

    expect(screen.getByText("Fresh Milk")).toBeTruthy();
  });

  // TEST 9: Check automatic slide change
  it("should automatically change slides after 4 seconds", () => {
    vi.useFakeTimers();

    render(
      <MemoryRouter>
        <Carousel />
      </MemoryRouter>,
    );

    expect(screen.getByText("Delicious Snacks")).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(4000);
    });

    expect(screen.getByText("Refreshing Cold Drinks")).toBeTruthy();
  });

  // TEST 10: Check all four slides
  it("should display all four slides through navigation", () => {
    render(
      <MemoryRouter>
        <Carousel />
      </MemoryRouter>,
    );

    const titles = [
      "Delicious Snacks",
      "Refreshing Cold Drinks",
      "Fresh Milk",
      "Quality Wheat Flour",
    ];

    titles.forEach((title) => {
      expect(screen.getByText(title)).toBeTruthy();

      fireEvent.click(screen.getByLabelText("Next slide"));
    });
  });
});
