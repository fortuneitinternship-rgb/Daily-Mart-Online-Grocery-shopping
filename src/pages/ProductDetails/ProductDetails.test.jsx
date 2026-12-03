import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProductDetails from "./ProductDetails";
import productsData from "../../data/products";

const { mockAddToCart, mockToggleWishlist, mockUseCart } = vi.hoisted(() => ({
  mockAddToCart: vi.fn(),
  mockToggleWishlist: vi.fn(),
  mockUseCart: vi.fn(),
}));

vi.mock("../../context/CartContext", () => ({
  useCart: mockUseCart,
}));

const sampleProduct = productsData[0];

const renderProductDetails = (id = sampleProduct.id) => {
  return render(
    <MemoryRouter initialEntries={[`/product/${id}`]}>
      <Routes>
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/products" element={<h1>Products Page</h1>} />
        <Route path="/checkout" element={<h1>Checkout Page</h1>} />
      </Routes>
    </MemoryRouter>,
  );
};

describe("ProductDetails Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockUseCart.mockReturnValue({
      addToCart: mockAddToCart,
      toggleWishlist: mockToggleWishlist,
      wishlist: [],
    });

    vi.spyOn(window, "alert").mockImplementation(() => {});
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  it("renders the product details page", () => {
    renderProductDetails();

    expect(
      screen.getByRole("heading", { name: sampleProduct.name }),
    ).toBeInTheDocument();
  });

  it("displays the product image", () => {
    renderProductDetails();

    expect(
      screen.getByRole("img", { name: sampleProduct.name }),
    ).toBeInTheDocument();
  });

  it("displays the product price", () => {
    const { container } = renderProductDetails();

    expect(
      container.querySelector(".product-price-section h2"),
    ).toHaveTextContent(`₹${sampleProduct.price}`);
  });

  it("displays the product category", () => {
    renderProductDetails();

    expect(screen.getByText(/Category:/)).toBeInTheDocument();
    expect(screen.getByText(sampleProduct.category)).toBeInTheDocument();
  });

  it("displays the product rating", () => {
    renderProductDetails();

    expect(
      screen.getByText(String(sampleProduct.rating || 4.5)),
    ).toBeInTheDocument();
  });

  it("displays the review count", () => {
    renderProductDetails();

    expect(screen.getByText("(124 reviews)")).toBeInTheDocument();
  });

  it("displays the old price when available", () => {
    const { container } = renderProductDetails();

    if (sampleProduct.oldPrice) {
      expect(container.querySelector("del")).toHaveTextContent(
        `₹${sampleProduct.oldPrice}`,
      );
    } else {
      expect(container.querySelector("del")).not.toBeInTheDocument();
    }
  });

  it("displays the discount when available", () => {
    const { container } = renderProductDetails();

    if (sampleProduct.discount) {
      expect(container.querySelector(".product-discount")).toHaveTextContent(
        sampleProduct.discount,
      );
    }
  });

  it("displays the New label when the product has a discount", () => {
    renderProductDetails();

    if (sampleProduct.discount) {
      expect(screen.getByText("New")).toBeInTheDocument();
    }
  });

  it("displays the default quantity as 1", () => {
    renderProductDetails();

    expect(
      screen.getByText("1", {
        selector: ".quantity-selector span",
      }),
    ).toBeInTheDocument();
  });

  it("increases the quantity", () => {
    renderProductDetails();

    const quantitySelector = document.querySelector(".quantity-selector");
    const buttons = within(quantitySelector).getAllByRole("button");

    fireEvent.click(buttons[1]);

    expect(within(quantitySelector).getByText("2")).toBeInTheDocument();
  });

  it("decreases the quantity", () => {
    renderProductDetails();

    const quantitySelector = document.querySelector(".quantity-selector");
    const buttons = within(quantitySelector).getAllByRole("button");

    fireEvent.click(buttons[1]);
    fireEvent.click(buttons[0]);

    expect(within(quantitySelector).getByText("1")).toBeInTheDocument();
  });

  it("does not allow quantity below 1", () => {
    renderProductDetails();

    const quantitySelector = document.querySelector(".quantity-selector");
    const buttons = within(quantitySelector).getAllByRole("button");

    fireEvent.click(buttons[0]);

    expect(within(quantitySelector).getByText("1")).toBeInTheDocument();
  });

  it("adds the product to cart", () => {
    renderProductDetails();

    const addToCartButton = document.querySelector(".add-to-cart-details");

    fireEvent.click(addToCartButton);

    expect(mockAddToCart).toHaveBeenCalledWith(sampleProduct);

    expect(window.alert).toHaveBeenCalledWith(
      `${sampleProduct.name} added to cart!`,
    );
  });
  it("adds the selected quantity to cart", () => {
    renderProductDetails();

    const quantitySelector = document.querySelector(".quantity-selector");
    const buttons = within(quantitySelector).getAllByRole("button");

    fireEvent.click(buttons[1]);
    fireEvent.click(buttons[1]);

    const addToCartButton = document.querySelector(".add-to-cart-details");

    fireEvent.click(addToCartButton);

    expect(mockAddToCart).toHaveBeenCalledTimes(3);
  });

  it("navigates to checkout when Order Now is clicked", () => {
    renderProductDetails();

    fireEvent.click(screen.getByRole("button", { name: /Order Now/i }));

    expect(
      screen.getByRole("heading", { name: "Checkout Page" }),
    ).toBeInTheDocument();
    expect(mockAddToCart).toHaveBeenCalledWith(sampleProduct);
  });

  it("adds the selected quantity before navigating to checkout", () => {
    renderProductDetails();

    const quantitySelector = document.querySelector(".quantity-selector");
    const buttons = within(quantitySelector).getAllByRole("button");

    fireEvent.click(buttons[1]);

    fireEvent.click(screen.getByRole("button", { name: /Order Now/i }));

    expect(mockAddToCart).toHaveBeenCalledTimes(2);
    expect(
      screen.getByRole("heading", { name: "Checkout Page" }),
    ).toBeInTheDocument();
  });

  it("toggles the product wishlist", () => {
    renderProductDetails();

    fireEvent.click(screen.getByRole("button", { name: "Toggle wishlist" }));

    expect(mockToggleWishlist).toHaveBeenCalledWith(sampleProduct);
  });

  it("displays the product details tab by default", () => {
    renderProductDetails();

    expect(
      screen.getByRole("heading", { name: "About This Product" }),
    ).toBeInTheDocument();
  });

  it("displays the product description", () => {
    renderProductDetails();

    const description =
      sampleProduct.description ||
      `${sampleProduct.name} is a quality grocery product, perfect for your everyday needs.`;

    expect(screen.getByText(description)).toBeInTheDocument();
  });

  it("displays product benefits", () => {
    renderProductDetails();

    expect(screen.getByText("Fresh and Quality Product")).toBeInTheDocument();
    expect(screen.getByText("Carefully Packed")).toBeInTheDocument();
    expect(screen.getByText("Great Value for Money")).toBeInTheDocument();
  });

  it("switches to the reviews tab", () => {
    renderProductDetails();

    fireEvent.click(screen.getByRole("button", { name: /Reviews \(124\)/i }));

    expect(
      screen.getByRole("heading", { name: "Customer Reviews" }),
    ).toBeInTheDocument();
  });

  it("displays customer reviews", () => {
    renderProductDetails();

    fireEvent.click(screen.getByRole("button", { name: /Reviews \(124\)/i }));

    expect(
      screen.getByText("Good quality product. I am happy with my purchase!"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Good product and fast delivery."),
    ).toBeInTheDocument();
  });

  it("switches to the related products tab", () => {
    renderProductDetails();

    fireEvent.click(screen.getByRole("button", { name: "Related Products" }));

    expect(
      screen.getByRole("heading", { name: "You May Also Like" }),
    ).toBeInTheDocument();
  });

  it("displays related products", () => {
    renderProductDetails();

    fireEvent.click(screen.getByRole("button", { name: "Related Products" }));

    const relatedProduct = productsData.find(
      (item) => String(item.id) !== String(sampleProduct.id),
    );

    if (relatedProduct) {
      expect(
        screen.getByRole("heading", { name: relatedProduct.name }),
      ).toBeInTheDocument();
    }
  });

  it("adds a related product to cart", () => {
    renderProductDetails();

    fireEvent.click(screen.getByRole("button", { name: "Related Products" }));

    const relatedProduct = productsData.find(
      (item) => String(item.id) !== String(sampleProduct.id),
    );

    if (relatedProduct) {
      const relatedCard = document.querySelector(`.related-product-card`);

      fireEvent.click(
        within(relatedCard).getByRole("button", {
          name: /Add to Cart/i,
        }),
      );

      expect(mockAddToCart).toHaveBeenCalledWith(relatedProduct);
      expect(window.alert).toHaveBeenCalledWith(
        `${relatedProduct.name} added to cart!`,
      );
    }
  });

  it("navigates to products when View All is clicked", () => {
    renderProductDetails();

    fireEvent.click(screen.getByRole("button", { name: /View All/i }));

    expect(
      screen.getByRole("heading", { name: "Products Page" }),
    ).toBeInTheDocument();
  });

  it("navigates back to products", () => {
    renderProductDetails();

    fireEvent.click(screen.getByRole("button", { name: /Back to Products/i }));

    expect(
      screen.getByRole("heading", { name: "Products Page" }),
    ).toBeInTheDocument();
  });

  it("displays product not found for an invalid product ID", () => {
    renderProductDetails("invalid-product-id");

    expect(
      screen.getByRole("heading", { name: "Product Not Found" }),
    ).toBeInTheDocument();
  });

  it("navigates to products from the not found page", () => {
    renderProductDetails("invalid-product-id");

    fireEvent.click(screen.getByRole("button", { name: "Back to Products" }));

    expect(
      screen.getByRole("heading", { name: "Products Page" }),
    ).toBeInTheDocument();
  });

  it("displays product thumbnails when multiple images are available", () => {
    const { container } = renderProductDetails();

    if (sampleProduct.images?.length > 0) {
      expect(container.querySelectorAll(".product-thumbnails img").length).toBe(
        sampleProduct.images.length,
      );
    }
  });

  it("changes the main image when a thumbnail is clicked", () => {
    const { container } = renderProductDetails();

    if (sampleProduct.images?.length > 1) {
      const thumbnails = container.querySelectorAll(".product-thumbnails img");

      fireEvent.click(thumbnails[1]);

      expect(
        container.querySelector(".main-product-image img"),
      ).toHaveAttribute("src", sampleProduct.images[1]);
    }
  });

  it("displays the default product image when no extra images exist", () => {
    const { container } = renderProductDetails();

    expect(container.querySelector(".main-product-image img")).toHaveAttribute(
      "src",
      sampleProduct.image,
    );
  });
});
