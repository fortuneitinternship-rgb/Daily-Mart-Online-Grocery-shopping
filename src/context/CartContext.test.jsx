import "@testing-library/jest-dom/vitest";

import { describe, it, expect, beforeEach, afterEach } from "vitest";

import { renderHook, act, cleanup } from "@testing-library/react";

import { CartProvider, useCart } from "./CartContext";

// Test product
const product = {
  id: 1,
  name: "Apple",
  price: 100,
  image: "apple.jpg",
};

// Customer details
const customerDetails = {
  name: "Test User",
  email: "test@gmail.com",
  phone: "9876543210",
  address: "Hyderabad",
  pincode: "500001",
  payment: "UPI",
};

describe("CartContext Testing", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  const setup = () =>
    renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

  // 1. Empty cart
  it("should initialize with an empty cart", () => {
    const { result } = setup();

    expect(result.current.cart).toEqual([]);
  });

  // 2. Empty wishlist
  it("should initialize with an empty wishlist", () => {
    const { result } = setup();

    expect(result.current.wishlist).toEqual([]);
  });

  // 3. Add product to cart
  it("should add a product to cart", () => {
    const { result } = setup();

    act(() => {
      result.current.addToCart(product);
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0].name).toBe("Apple");
    expect(result.current.cart[0].quantity).toBe(1);
  });

  // 4. Increase quantity
  it("should increase quantity when adding the same product again", () => {
    const { result } = setup();

    act(() => {
      result.current.addToCart(product);
      result.current.addToCart(product);
    });

    expect(result.current.cart[0].quantity).toBe(2);
  });

  // 5. Remove product from cart
  it("should remove a product from cart", () => {
    const { result } = setup();

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      result.current.removeFromCart(1);
    });

    expect(result.current.cart).toEqual([]);
  });

  // 6. Update quantity
  it("should update product quantity", () => {
    const { result } = setup();

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      result.current.updateQuantity(1, 5);
    });

    expect(result.current.cart[0].quantity).toBe(5);
  });

  // 7. Minimum quantity
  it("should keep minimum quantity as 1", () => {
    const { result } = setup();

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      result.current.updateQuantity(1, 0);
    });

    expect(result.current.cart[0].quantity).toBe(1);
  });

  // 8. Add product to wishlist
  it("should add a product to wishlist", () => {
    const { result } = setup();

    act(() => {
      result.current.addToWishlist(product);
    });

    expect(result.current.wishlist).toHaveLength(1);
  });

  // 9. Prevent duplicate wishlist products
  it("should not add duplicate products to wishlist", () => {
    const { result } = setup();

    act(() => {
      result.current.addToWishlist(product);
      result.current.addToWishlist(product);
    });

    expect(result.current.wishlist).toHaveLength(1);
  });

  // 10. Remove from wishlist
  it("should remove a product from wishlist", () => {
    const { result } = setup();

    act(() => {
      result.current.addToWishlist(product);
    });

    act(() => {
      result.current.removeFromWishlist(1);
    });

    expect(result.current.wishlist).toEqual([]);
  });

  // 11. Toggle wishlist - Add
  it("should add product when toggling wishlist", () => {
    const { result } = setup();

    act(() => {
      result.current.toggleWishlist(product);
    });

    expect(result.current.wishlist).toHaveLength(1);
  });

  // 12. Toggle wishlist - Remove
  it("should remove product when toggling an existing wishlist item", () => {
    const { result } = setup();

    act(() => {
      result.current.toggleWishlist(product);
    });

    act(() => {
      result.current.toggleWishlist(product);
    });

    expect(result.current.wishlist).toEqual([]);
  });

  // 13. Empty orders
  it("should initialize with an empty orders list", () => {
    const { result } = setup();

    expect(result.current.orders).toEqual([]);
  });

  // 14. Place order with empty cart
  it("should return null when placing an order with an empty cart", () => {
    const { result } = setup();

    let order;

    act(() => {
      order = result.current.placeOrder(customerDetails);
    });

    expect(order).toBeNull();
  });

  // 15. Place order successfully
  it("should place an order successfully", () => {
    const { result } = setup();

    let order;

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      order = result.current.placeOrder(customerDetails);
    });

    expect(order).not.toBeNull();
    expect(order.customer.name).toBe("Test User");
    expect(order.items).toHaveLength(1);
    expect(order.status).toBe("Pending");
    expect(result.current.orders).toHaveLength(1);
  });

  // 16. Calculate delivery fee
  it("should calculate delivery fee correctly", () => {
    const { result } = setup();

    let order;

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      order = result.current.placeOrder(customerDetails);
    });

    expect(order.subtotal).toBe(100);
    expect(order.deliveryFee).toBe(25);
    expect(order.total).toBe(125);
  });

  // 17. Free delivery
  it("should provide free delivery for orders of 700 or more", () => {
    const { result } = setup();

    let order;

    act(() => {
      result.current.addToCart({
        ...product,
        price: 700,
      });
    });

    act(() => {
      order = result.current.placeOrder(customerDetails);
    });

    expect(order.subtotal).toBe(700);
    expect(order.deliveryFee).toBe(0);
    expect(order.total).toBe(700);
  });

  // 18. Clear cart after placing order
  it("should clear cart after placing an order", () => {
    const { result } = setup();

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      result.current.placeOrder(customerDetails);
    });

    expect(result.current.cart).toEqual([]);
  });

  // 19. Update order status
  it("should update order status", () => {
    const { result } = setup();

    let order;

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      order = result.current.placeOrder(customerDetails);
    });

    act(() => {
      result.current.updateOrderStatus(order.id, "Delivered");
    });

    expect(result.current.orders[0].status).toBe("Delivered");
  });

  // 20. Cancel pending order
  it("should cancel an order that is not delivered", () => {
    const { result } = setup();

    let order;

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      order = result.current.placeOrder(customerDetails);
    });

    act(() => {
      result.current.cancelOrder(order.id);
    });

    expect(result.current.orders[0].status).toBe("Cancelled");
  });

  // 21. Do not cancel delivered order
  it("should not cancel an order that is already delivered", () => {
    const { result } = setup();

    let order;

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      order = result.current.placeOrder(customerDetails);
    });

    act(() => {
      result.current.updateOrderStatus(order.id, "Delivered");
    });

    act(() => {
      result.current.cancelOrder(order.id);
    });

    expect(result.current.orders[0].status).toBe("Delivered");
  });

  // 22. Save orders in localStorage
  it("should save orders in localStorage", () => {
    const { result } = setup();

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      result.current.placeOrder(customerDetails);
    });

    const savedOrders = JSON.parse(localStorage.getItem("dailyMartOrders"));

    expect(savedOrders).toHaveLength(1);
    expect(savedOrders[0].customer.name).toBe("Test User");
  });

  // 23. Load existing orders
  it("should load existing orders from localStorage", () => {
    const existingOrders = [
      {
        id: "DM001",
        customer: {
          name: "Existing User",
        },
        status: "Pending",
      },
    ];

    localStorage.setItem("dailyMartOrders", JSON.stringify(existingOrders));

    const { result } = setup();

    expect(result.current.orders).toEqual(existingOrders);
  });

  // 24. Load old orders storage key
  it("should load orders from the old orders storage key", () => {
    const existingOrders = [
      {
        id: "DM002",
        customer: {
          name: "Old User",
        },
        status: "Pending",
      },
    ];

    localStorage.setItem("orders", JSON.stringify(existingOrders));

    const { result } = setup();

    expect(result.current.orders).toEqual(existingOrders);
  });

  // 25. Save using both localStorage keys
  it("should save orders using both localStorage keys", () => {
    const { result } = setup();

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      result.current.placeOrder(customerDetails);
    });

    const newOrders = JSON.parse(localStorage.getItem("orders"));

    const dailyMartOrders = JSON.parse(localStorage.getItem("dailyMartOrders"));

    expect(newOrders).toHaveLength(1);
    expect(dailyMartOrders).toHaveLength(1);

    expect(newOrders[0].id).toBe(dailyMartOrders[0].id);
  });
});
