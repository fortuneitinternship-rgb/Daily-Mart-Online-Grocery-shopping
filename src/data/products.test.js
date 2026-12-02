import "@testing-library/jest-dom/vitest";

import { describe, it, expect } from "vitest";
import products from "./products";

describe("Products Data Testing", () => {
  // 1. Check products is an array
  it("should export products as an array", () => {
    expect(Array.isArray(products)).toBe(true);
  });

  // 2. Check products are available
  it("should contain products", () => {
    expect(products.length).toBeGreaterThan(0);
  });

  // 3. Check product structure
  it("should have required properties in every product", () => {
    products.forEach((product) => {
      expect(product).toHaveProperty("id");
      expect(product).toHaveProperty("name");
      expect(product).toHaveProperty("price");
      expect(product).toHaveProperty("category");
      expect(product).toHaveProperty("image");
      expect(product).toHaveProperty("rating");
    });
  });

  // 4. Check product ID
  it("should have a valid ID for every product", () => {
    products.forEach((product) => {
      expect(product.id).toBeDefined();
    });
  });

  // 5. Check product name
  it("should have a non-empty product name", () => {
    products.forEach((product) => {
      expect(typeof product.name).toBe("string");
      expect(product.name.trim()).not.toBe("");
    });
  });

  // 6. Check product price
  it("should have a valid product price", () => {
    products.forEach((product) => {
      expect(typeof product.price).toBe("number");
      expect(product.price).toBeGreaterThanOrEqual(0);
    });
  });

  // 7. Check old price
  it("should have a valid old price", () => {
    products.forEach((product) => {
      expect(typeof product.oldPrice).toBe("number");
      expect(product.oldPrice).toBeGreaterThanOrEqual(0);
    });
  });

  // 8. Check product rating
  it("should have ratings between 0 and 5", () => {
    products.forEach((product) => {
      expect(product.rating).toBeGreaterThanOrEqual(0);
      expect(product.rating).toBeLessThanOrEqual(5);
    });
  });

  // 9. Check product category
  it("should have a valid category", () => {
    products.forEach((product) => {
      expect(typeof product.category).toBe("string");
      expect(product.category.trim()).not.toBe("");
    });
  });

  // 10. Check product image
  it("should have a valid image URL", () => {
    products.forEach((product) => {
      expect(typeof product.image).toBe("string");
      expect(product.image).toMatch(/^https?:\/\//);
    });
  });

  // 11. Check discount property
  it("should have a valid discount when provided", () => {
    products.forEach((product) => {
      if (product.discount !== undefined) {
        expect(typeof product.discount).toBe("string");
        expect(product.discount).toContain("OFF");
      }
    });
  });

  // 12. Check brand property
  it("should have a valid brand when provided", () => {
    products.forEach((product) => {
      if (product.brand !== undefined) {
        expect(typeof product.brand).toBe("string");
        expect(product.brand.trim()).not.toBe("");
      }
    });
  });

  // 13. Check Potato Chips product
  it("should contain Potato Chips", () => {
    const product = products.find((item) => item.name === "Potato Chips");

    expect(product).toBeDefined();
    expect(product.price).toBe(20);
    expect(product.category).toBe("Snacks");
  });

  // 14. Check Basmati Rice product
  it("should contain Basmati Rice 5kg", () => {
    const product = products.find((item) => item.name === "Basmati Rice 5kg");

    expect(product).toBeDefined();
    expect(product.price).toBe(250);
    expect(product.category).toBe("Rice & Dal");
  });

  // 15. Check Personal Care products
  it("should contain Personal Care products", () => {
    const personalCareProducts = products.filter(
      (item) => item.category === "Personal Care",
    );

    expect(personalCareProducts.length).toBeGreaterThan(0);
  });

  // 16. Check Chips products
  it("should contain Chips products", () => {
    const chipsProducts = products.filter((item) => item.category === "Chips");

    expect(chipsProducts.length).toBeGreaterThan(0);
  });

  // 17. Check Chocolates products
  it("should contain Chocolates products", () => {
    const chocolateProducts = products.filter(
      (item) => item.category === "Chocolates",
    );

    expect(chocolateProducts.length).toBeGreaterThan(0);
  });

  // 18. Check Biscuits products
  it("should contain Biscuits products", () => {
    const biscuitProducts = products.filter(
      (item) => item.category === "Biscuits",
    );

    expect(biscuitProducts.length).toBeGreaterThan(0);
  });

  // 19. Check Shampoo products
  it("should contain Shampoo products", () => {
    const shampooProducts = products.filter(
      (item) => item.category === "Shampoo",
    );

    expect(shampooProducts.length).toBeGreaterThan(0);
  });

  // 20. Check unique product IDs
  it("should have unique product IDs", () => {
    const ids = products.map((product) => product.id);
    const uniqueIds = new Set(ids);

    expect(uniqueIds.size).toBe(ids.length);
  });
});
