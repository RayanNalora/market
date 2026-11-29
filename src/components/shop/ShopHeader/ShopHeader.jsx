import { Link } from "react-router-dom";
import "./ShopHeader.css"

function ShopHeader() {
  return (
    <div className="shop-header">
      <p className="breadcrumb">
        <Link to="/">Home</Link> / All Products
      </p>

      <h1>All Products</h1>

      <p className="shop-description">
        Premium audio gear and accessories for every lifestyle.
      </p>
    </div>
  );
}

export default ShopHeader;
