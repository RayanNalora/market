import ShopHeader from "../../components/shop/ShopHeader/ShopHeader";
import Filters from "../../components/shop/Filters/Filters";
import ProductGrid from "../../components/shop/ProductGrid/ProductGrid";
import "../../styles/shopLayout.css";

function Shop() {
  return (
    <main className="shop-page">
      <ShopHeader />

      <div className="shop-content">
        <Filters />
        <ProductGrid />
      </div>
    </main>
  );
}

export default Shop;
