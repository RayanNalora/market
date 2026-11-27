import { Link } from "react-router-dom";
import banners from "../../../data/banners";
import "./PromotionalBanners.css";

function PromotionalBanners() {
  return (
    <section className="promotional-banners">
      <div className="banners-container">

      {banners.map((banner) => {
        return (
            <div className="promo-banner" key={banner.id}>
            <img src={banner.image} alt={banner.title} />

            <div
                className={`promo-banner-content ${
                banner.imagePosition === "right" ? "left" : "right"
                }`}
            >
                {banner.subtitle && (
                <p className="promo-subtitle">{banner.subtitle}</p>
                )}

                <h2>{banner.title}</h2>

                {banner.description && (
                <p className="promo-description">{banner.description}</p>
                )}

                <Link to="/shop" className="promo-link">
                {banner.buttonText} →
                </Link>
            </div>
            </div>
        );
        })}

      </div>
    </section>
  );
}

export default PromotionalBanners;
