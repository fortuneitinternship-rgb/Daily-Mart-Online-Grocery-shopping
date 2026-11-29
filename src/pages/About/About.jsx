import React from "react";

function About() {
  return (
    <div className="container mt-5 mb-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-success">About Daily Mart</h2>

        <p className="text-muted">
          Your trusted partner for everyday grocery shopping.
        </p>
      </div>

      {/* About Content */}
      <div className="row align-items-center g-4">
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
            alt="Fresh groceries"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h3 className="fw-bold">Welcome to Daily Mart!</h3>

          <p className="text-muted mt-3">
            Daily Mart is an online grocery shopping platform designed to make
            everyday shopping simple and convenient.
          </p>

          <p className="text-muted">
            We offer a wide range of grocery products including fresh fruits,
            vegetables, rice, dal, wheat flour, snacks, personal care products
            and household essentials.
          </p>

          <p className="text-muted">
            Our goal is to provide customers with a convenient shopping
            experience, quality products and affordable prices.
          </p>
        </div>
      </div>

      {/* Our Services */}
      <div className="text-center mt-5 mb-4">
        <h3 className="fw-bold text-success">Why Choose Daily Mart?</h3>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center p-4 h-100">
            <i className="bi bi-basket text-success fs-1"></i>
            <h5 className="mt-3">Quality Products</h5>
            <p className="text-muted">
              Shop for everyday essentials in one convenient place.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center p-4 h-100">
            <i className="bi bi-currency-rupee text-success fs-1"></i>
            <h5 className="mt-3">Affordable Prices</h5>
            <p className="text-muted">
              Enjoy budget-friendly prices on your favourite products.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center p-4 h-100">
            <i className="bi bi-truck text-success fs-1"></i>
            <h5 className="mt-3">Convenient Shopping</h5>
            <p className="text-muted">
              Shop online and get your groceries delivered conveniently.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
