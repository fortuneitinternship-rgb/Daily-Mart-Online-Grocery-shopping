import React from "react";
import products from "../../data/products";
import ProductCard from "../../components/ProductCard/ProductCard";

function Products() {
  return (
    <div className="container mt-4">
      <h2>All Products</h2>

      <div className="row">
        {products.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
