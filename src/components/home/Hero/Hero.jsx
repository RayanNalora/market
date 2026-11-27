import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* Hero Content */}
        <div className="hero-content">
          <span className="hero-tag">
            DISCOVER THE FUTURE
          </span>

          <h1>
            Technology
            <br />
            That <span>Moves You.</span>
          </h1>

          <p>
            Discover the latest tech essentials designed
            to elevate your everyday experience.
            Quality, innovation, and style — all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/shop" className="hero-btn primary-btn">
              Shop Now
              <span>→</span>
            </Link>

            <Link
              to="/#new-arrivals"
              className="hero-btn secondary-btn"
            >
              Explore Collection
            </Link>
          </div>

          <div className="hero-note">
            <span></span>
            Your world. Your technology.
          </div>
        </div>

        {/* Hero Image */}
        <div className="hero-image-wrapper">
          <div className="hero-image">
            <img
              src="https://blog.kakaocdn.net/dn/cwykkZ/btsCAhLpW5s/ul89gWFjmFbwevV6FdKZ00/img.png"
              alt="Premium wireless headphones and earbuds"
            />
          </div>

          <div className="hero-image-label">
            <span>01 / 03</span>
            <p>Designed for your lifestyle</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
