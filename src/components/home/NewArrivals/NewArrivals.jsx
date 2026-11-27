import { Link } from "react-router-dom";
import "./NewArrivals.css";

function NewArrivals({ products = []}) {

  return (
    <section className="new-arrivals">
      <div className="new-arrivals-header">
        <h2>NEW ARRIVALS</h2>

        <Link to="/shop" className="shop-all-link">
          SHOP ALL NEW <span>→</span>
        </Link>
      </div>

      <div className="products-grid">
        { products.map((item) => {
            return (
                <div className="product-card" key={item.id}>

                <div className="product-image">
                    <img src={item.image} alt={item.name} />
                </div>

                <p className="product-name">
                    {item.name}
                </p>

                <p className="product-price">
                    {item.price.toFixed(2)}
                </p>

                <div className="product-colors">
                {item.colors.map((color, index) => {
                    return (
                        <span
                        key={index}
                        className="color-circle"
                        style={{ backgroundColor: color }}
                        />
                    );
                    })}

                </div>

                </div>
            );
            })}

      </div>
    </section>
  );
}

export default NewArrivals;
