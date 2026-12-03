import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import Contact from "./Contact";

describe("Contact Component Tests", () => {
  beforeEach(() => {
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  // 1. Render Contact heading
  it("renders Contact Us heading", () => {
    render(<Contact />);

    expect(
      screen.getByRole("heading", { name: "Contact Us" }),
    ).toBeInTheDocument();
  });

  // 2. Render description
  it("renders contact description", () => {
    render(<Contact />);

    expect(
      screen.getByText("Have questions? We are happy to help you!"),
    ).toBeInTheDocument();
  });

  // 3. Render Get In Touch heading
  it("renders Get In Touch heading", () => {
    render(<Contact />);

    expect(
      screen.getByRole("heading", { name: "Get In Touch" }),
    ).toBeInTheDocument();
  });

  // 4. Render email information
  it("displays support email", () => {
    render(<Contact />);

    expect(screen.getByText("support@dailymart.com")).toBeInTheDocument();
  });

  // 5. Render phone information
  it("displays phone number", () => {
    render(<Contact />);

    expect(screen.getByText("+91 XXXXX XXXXX")).toBeInTheDocument();
  });

  // 6. Render location
  it("displays location", () => {
    render(<Contact />);

    expect(screen.getByText("India")).toBeInTheDocument();
  });

  // 7. Render working hours
  it("displays working hours", () => {
    render(<Contact />);

    const workingHours = screen
      .getByText("Working Hours")
      .parentElement.querySelector("p");

    expect(workingHours).toHaveTextContent("Monday - Saturday");
    expect(workingHours).toHaveTextContent("9:00 AM - 8:00 PM");
  });

  // 8. Render Send Us a Message heading
  it("renders Send Us a Message heading", () => {
    render(<Contact />);

    expect(
      screen.getByRole("heading", { name: "Send Us a Message" }),
    ).toBeInTheDocument();
  });

  // 9. Render name input
  it("renders name input", () => {
    render(<Contact />);

    expect(screen.getByPlaceholderText("Enter your name")).toBeInTheDocument();
  });

  // 10. Render email input
  it("renders email input", () => {
    render(<Contact />);

    expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
  });

  // 11. Render subject input
  it("renders subject input", () => {
    render(<Contact />);

    expect(screen.getByPlaceholderText("Enter subject")).toBeInTheDocument();
  });

  // 12. Render message textarea
  it("renders message textarea", () => {
    render(<Contact />);

    expect(
      screen.getByPlaceholderText("Write your message..."),
    ).toBeInTheDocument();
  });

  // 13. Render Send Message button
  it("renders Send Message button", () => {
    render(<Contact />);

    expect(
      screen.getByRole("button", { name: /send message/i }),
    ).toBeInTheDocument();
  });

  // 14. Name field is required
  it("makes name field required", () => {
    render(<Contact />);

    expect(screen.getByPlaceholderText("Enter your name")).toBeRequired();
  });

  // 15. Email field is required
  it("makes email field required", () => {
    render(<Contact />);

    expect(screen.getByPlaceholderText("Enter your email")).toBeRequired();
  });

  // 16. Subject field is required
  it("makes subject field required", () => {
    render(<Contact />);

    expect(screen.getByPlaceholderText("Enter subject")).toBeRequired();
  });

  // 17. Message field is required
  it("makes message field required", () => {
    render(<Contact />);

    expect(screen.getByPlaceholderText("Write your message...")).toBeRequired();
  });

  // 18. Update form fields
  it("updates form fields when user types", () => {
    render(<Contact />);

    fireEvent.change(screen.getByPlaceholderText("Enter your name"), {
      target: { value: "Test User" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "test@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter subject"), {
      target: { value: "Order enquiry" },
    });

    fireEvent.change(screen.getByPlaceholderText("Write your message..."), {
      target: { value: "I need help with my order." },
    });

    expect(screen.getByPlaceholderText("Enter your name")).toHaveValue(
      "Test User",
    );
    expect(screen.getByPlaceholderText("Enter your email")).toHaveValue(
      "test@gmail.com",
    );
    expect(screen.getByPlaceholderText("Enter subject")).toHaveValue(
      "Order enquiry",
    );
    expect(screen.getByPlaceholderText("Write your message...")).toHaveValue(
      "I need help with my order.",
    );
  });

  // 19. Submit contact form
  it("displays success alert when form is submitted", () => {
    render(<Contact />);

    fireEvent.change(screen.getByPlaceholderText("Enter your name"), {
      target: { value: "Test User" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "test@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter subject"), {
      target: { value: "Order enquiry" },
    });

    fireEvent.change(screen.getByPlaceholderText("Write your message..."), {
      target: { value: "I need help with my order." },
    });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(window.alert).toHaveBeenCalledWith(
      "Thank you! Your message has been submitted.",
    );
  });

  // 20. Reset form after submission
  it("clears all fields after successful submission", () => {
    render(<Contact />);

    fireEvent.change(screen.getByPlaceholderText("Enter your name"), {
      target: { value: "Test User" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "test@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter subject"), {
      target: { value: "Order enquiry" },
    });

    fireEvent.change(screen.getByPlaceholderText("Write your message..."), {
      target: { value: "I need help with my order." },
    });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(screen.getByPlaceholderText("Enter your name")).toHaveValue("");
    expect(screen.getByPlaceholderText("Enter your email")).toHaveValue("");
    expect(screen.getByPlaceholderText("Enter subject")).toHaveValue("");
    expect(screen.getByPlaceholderText("Write your message...")).toHaveValue(
      "",
    );
  });
});
