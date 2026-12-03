import React, { useState } from "react";
import products from "../../data/products";
import ProductCard from "../../components/ProductCard/ProductCard";
import "./Categories.css";

function Categories() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const categories = [
    "All",
    "Snacks",
    "Rice & Dal",
    "Flours",
    "Personal Care",
    "Vegetables",
    "Fruits",
    "Dairy",
    "Dry Fruits",
  ];

  let filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === "All" || product.category === selectedCategory;

    const searchMatch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="category-page">
      <div className="category-heading">
        <h2>SNACKS & GROCERIES</h2>
        <p>Discover your everyday grocery essentials.</p>
      </div>

      <div className="row">
        {/* LEFT FILTER SECTION */}

        <div className="col-lg-3">
          <div className="filter-section">
            <h4>FILTERS</h4>
            <hr />

            <h5>Categories</h5>

            {categories.map((category) => (
              <div className="form-check" key={category}>
                <input
                  type="radio"
                  id={`category-${category}`}
                  className="form-check-input"
                  name="category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={() => setSelectedCategory(category)}
                />

                <label
                  htmlFor={`category-${category}`}
                  className="form-check-label"
                >
                  {category}
                </label>
              </div>
            ))}
            <hr />

            <h5>Price Range</h5>

            <div className="form-check">
              <input type="checkbox" className="form-check-input" />
              <label>Under ₹50</label>
            </div>

            <div className="form-check">
              <input type="checkbox" className="form-check-input" />
              <label>₹50 - ₹100</label>
            </div>

            <div className="form-check">
              <input type="checkbox" className="form-check-input" />
              <label>₹100 - ₹200</label>
            </div>

            <div className="form-check">
              <input type="checkbox" className="form-check-input" />
              <label>Above ₹200</label>
            </div>
          </div>
        </div>

        {/* RIGHT PRODUCT SECTION */}

        <div className="col-lg-9">
          <div className="product-toolbar">
            <div>
              <h4>All Grocery Products</h4>
              <p>{filteredProducts.length} Products Available</p>
            </div>

            <input
              type="text"
              className="form-control"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Sort By</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          {/* PRODUCT CARDS */}

          <div className="row mt-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div className="col-lg-4 col-md-6 mb-4" key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))
            ) : (
              <h5>No products found!</h5>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Categories;
