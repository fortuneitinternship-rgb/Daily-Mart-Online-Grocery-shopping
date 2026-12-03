import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NotFound from "./NotFound";

describe("NotFound Component Tests", () => {
  const renderNotFound = () =>
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    );

  it("renders NotFound component", () => {
    renderNotFound();

    expect(
      screen.getByRole("heading", { name: /404 – Page Not Found/i }),
    ).toBeInTheDocument();
  });

  it("displays 404 heading", () => {
    renderNotFound();

    expect(screen.getByText("404 – Page Not Found")).toBeInTheDocument();
  });

  it("displays error description", () => {
    renderNotFound();

    expect(
      screen.getByText("The page you are looking for does not exist."),
    ).toBeInTheDocument();
  });

  it("renders Go Home link", () => {
    renderNotFound();

    expect(screen.getByRole("link", { name: "Go Home" })).toBeInTheDocument();
  });

  it("navigates Go Home link to homepage", () => {
    renderNotFound();

    expect(screen.getByRole("link", { name: "Go Home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("applies success button styling", () => {
    renderNotFound();

    expect(screen.getByRole("link", { name: "Go Home" })).toHaveClass(
      "btn",
      "btn-success",
    );
  });

  it("renders the centered container", () => {
    const { container } = renderNotFound();

    expect(container.querySelector(".container")).toBeInTheDocument();
    expect(container.querySelector(".text-center")).toBeInTheDocument();
  });

  it("renders the correct paragraph styling", () => {
    renderNotFound();

    expect(
      screen.getByText("The page you are looking for does not exist."),
    ).toHaveClass("text-muted");
  });
});
