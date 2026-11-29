import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import productsData from "../../data/products";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart, toggleWishlist, wishlist } = useCart();

  const product = productsData.find((item) => String(item.id) === String(id));

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("details");
  const [selectedImage, setSelectedImage] = useState(product?.image || "");

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <button onClick={() => navigate("/products")}>Back to Products</button>
      </div>
    );
  }

  // CHECK WISHLIST
  const isWishlisted = wishlist.some(
    (item) => String(item.id) === String(product.id),
  );

  // PRODUCT IMAGES
  const images = product.images?.length > 0 ? product.images : [product.image];

  // GET ALL OTHER PRODUCTS
  const relatedProducts = productsData.filter(
    (item) => String(item.id) !== String(product.id),
  );

  // QUANTITY
  const increaseQuantity = () => {
    setQuantity((previous) => previous + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((previous) => Math.max(1, previous - 1));
  };

  // ADD TO CART
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    alert(`${product.name} added to cart!`);
  };

  // ORDER NOW
  const handleOrderNow = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    navigate("/checkout");
  };

  // WISHLIST
  const handleWishlist = () => {
    toggleWishlist(product);
  };

  return (
    <div className="product-details-page">
      {/* TOP PRODUCT SECTION */}
      <div className="product-details-container">
        {/* PRODUCT IMAGE GALLERY */}
        <div className="product-gallery">
          <div className="product-thumbnails">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.name} ${index + 1}`}
                className={selectedImage === image ? "selected-thumbnail" : ""}
                onClick={() => setSelectedImage(image)}
              />
            ))}
          </div>

          <div className="main-product-image">
            {product.discount && <span className="product-new-label">New</span>}

            <img src={selectedImage || product.image} alt={product.name} />
          </div>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="product-information">
          {/* PRODUCT NAME AND WISHLIST */}
          <div className="product-title-row">
            <h1>{product.name}</h1>

            <button
              className={`product-wishlist-btn ${
                isWishlisted ? "wishlisted" : ""
              }`}
              onClick={handleWishlist}
              aria-label="Toggle wishlist"
            >
              <i
                className={isWishlisted ? "bi bi-heart-fill" : "bi bi-heart"}
              ></i>
            </button>
          </div>

          {/* RATING */}
          <div className="product-rating">
            <span>⭐</span>
            <strong>{product.rating || 4.5}</strong>
            <span className="review-count">(124 reviews)</span>
          </div>

          {/* PRICE */}
          <div className="product-price-section">
            <h2>₹{product.price}</h2>

            {product.oldPrice && <del>₹{product.oldPrice}</del>}

            {product.discount && (
              <span className="product-discount">{product.discount}</span>
            )}
          </div>

          {/* CATEGORY */}
          <p className="product-category">
            <strong>Category:</strong> {product.category}
          </p>

          {/* QUANTITY AND BUTTONS */}
          <div className="product-actions">
            <div className="quantity-selector">
              <button onClick={decreaseQuantity}>−</button>

              <span>{quantity}</span>

              <button onClick={increaseQuantity}>+</button>
            </div>

            <button className="add-to-cart-details" onClick={handleAddToCart}>
              <i className="bi bi-cart-plus"></i>
              Add to Cart
            </button>

            <button className="order-now-details" onClick={handleOrderNow}>
              <i className="bi bi-lightning-fill"></i>
              Order Now
            </button>
          </div>

          {/* BACK BUTTON */}
          <button
            className="back-products-btn"
            onClick={() => navigate("/products")}
          >
            <i className="bi bi-arrow-left"></i>
            Back to Products
          </button>
        </div>
      </div>

      {/* BOTTOM PRODUCT SECTION */}
      <div className="product-extra-section">
        {/* TABS */}
        <div className="product-tabs">
          <button
            className={activeTab === "details" ? "active-tab" : ""}
            onClick={() => setActiveTab("details")}
          >
            Product Details
          </button>

          <button
            className={activeTab === "reviews" ? "active-tab" : ""}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews (124)
          </button>

          <button
            className={activeTab === "related" ? "active-tab" : ""}
            onClick={() => setActiveTab("related")}
          >
            Related Products
          </button>
        </div>

        <div className="product-extra-content">
          {/* PRODUCT DETAILS */}
          {activeTab === "details" && (
            <>
              <div className="product-description">
                <h3>About This Product</h3>

                <p>
                  {product.description ||
                    `${product.name} is a quality grocery product, perfect for your everyday needs.`}
                </p>

                <div className="product-benefits">
                  <p>
                    <i className="bi bi-check-circle-fill"></i>
                    Fresh and Quality Product
                  </p>

                  <p>
                    <i className="bi bi-check-circle-fill"></i>
                    Carefully Packed
                  </p>

                  <p>
                    <i className="bi bi-check-circle-fill"></i>
                    Great Value for Money
                  </p>
                </div>
              </div>

              {/* ALL OTHER PRODUCTS */}
              <div className="recommended-products">
                <div className="recommended-heading">
                  <div>
                    <h3>You May Also Like</h3>
                    <p>Explore more products from Daily Mart</p>
                  </div>

                  <button onClick={() => navigate("/products")}>
                    View All →
                  </button>
                </div>

                <RelatedProducts
                  products={relatedProducts}
                  addToCart={addToCart}
                  navigate={navigate}
                />
              </div>
            </>
          )}

          {/* REVIEWS */}
          {activeTab === "reviews" && (
            <div className="product-reviews">
              <h3>Customer Reviews</h3>

              <div className="review-card">
                <h4>Customer</h4>
                <span>⭐⭐⭐⭐⭐</span>
                <p>Good quality product. I am happy with my purchase!</p>
              </div>

              <div className="review-card">
                <h4>Customer</h4>
                <span>⭐⭐⭐⭐</span>
                <p>Good product and fast delivery.</p>
              </div>
            </div>
          )}

          {/* RELATED PRODUCTS TAB */}
          {activeTab === "related" && (
            <div className="related-products-full">
              <h3>You May Also Like</h3>

              <RelatedProducts
                products={relatedProducts}
                addToCart={addToCart}
                navigate={navigate}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// RELATED PRODUCT CARDS
function RelatedProducts({ products, addToCart, navigate }) {
  if (products.length === 0) {
    return <p>No other products available.</p>;
  }

  return (
    <div className="related-products-grid">
      {products.map((item) => (
        <div className="related-product-card" key={item.id}>
          {item.discount && (
            <span className="related-discount">{item.discount}</span>
          )}

          <img
            src={item.image}
            alt={item.name}
            onClick={() => {
              navigate(`/product/${item.id}`);
              window.scrollTo(0, 0);
            }}
          />

          <h4
            onClick={() => {
              navigate(`/product/${item.id}`);
              window.scrollTo(0, 0);
            }}
          >
            {item.name}
          </h4>

          <p>₹{item.price}</p>

          {item.oldPrice && (
            <del className="related-old-price">₹{item.oldPrice}</del>
          )}

          <span className="related-rating">⭐ {item.rating || 4.5}</span>

          <button
            onClick={() => {
              addToCart(item);
              alert(`${item.name} added to cart!`);
            }}
          >
            <i className="bi bi-cart-plus"></i>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductDetails;
