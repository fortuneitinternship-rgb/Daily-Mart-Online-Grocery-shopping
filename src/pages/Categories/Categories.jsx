import React, { useState } from "react";
import products from "../../data/products";
import ProductCard from "../../components/ProductCard/ProductCard";

function Categories() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="container mt-4">
      <h2>Shop By Categories</h2>

      <div className="mb-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className="btn btn-outline-success me-2 mb-2"
          >
            {category}
          </button>
        ))}
      </div>

      <h4>{selectedCategory} Products</h4>

      <div className="row">
        {filteredProducts.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
