import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Carousel.css";

const slides = [
  {
    title: "Delicious Snacks",
    subtitle: "Enjoy your favourite snacks at the best prices.",
    image:
      "https://images.unsplash.com/photo-1621939514649-280e2aa2b7e5?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Refreshing Cold Drinks",
    subtitle: "Stay refreshed with your favourite cold drinks.",
    image:
      "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Fresh Milk",
    subtitle: "Get fresh and healthy milk delivered to your doorstep.",
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Quality Wheat Flour",
    subtitle: "Shop quality flour for your everyday cooking.",
    image:
      "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&w=1600&q=80",
  },
];

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((previous) => (previous + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (previous) => (previous - 1 + slides.length) % slides.length,
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="daily-carousel">
      <img
        src={slides[currentSlide].image}
        alt={slides[currentSlide].title}
        className="carousel-image"
      />

      <div className="carousel-overlay">
        <h1>{slides[currentSlide].title}</h1>

        <p>{slides[currentSlide].subtitle}</p>

        <Link to="/products" className="carousel-shop-btn">
          Shop Now
        </Link>
      </div>

      <button
        className="carousel-arrow previous"
        onClick={previousSlide}
        aria-label="Previous slide"
      >
        &#10094;
      </button>

      <button
        className="carousel-arrow next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        &#10095;
      </button>

      <div className="carousel-indicators">
        {slides.map((slide, index) => (
          <button
            key={index}
            className={
              currentSlide === index ? "indicator active" : "indicator"
            }
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to ${slide.title}`}
          />
        ))}
      </div>
    </div>
  );
}
