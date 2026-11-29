import ShopHeader from "../../components/shop/ShopHeader/ShopHeader";
import Filters from "../../components/shop/Filters/Filters";
import ProductGrid from "../../components/shop/ProductGrid/ProductGrid";
import "../../styles/shopLayout.css";
import { useState } from "react";
import { products } from "../../data/product";

function Shop() {
  const [selectedCategories , setSelectedCategories] = useState([])
  const [selectedColors , setSelectedColors] = useState([])
  const [maxPrice , setMaxPrice] = useState(500)
  const [inStockOnly , setInStockOnly] = useState(false)

  const filteredProducts = 
  products.filter((product) => {
    const matchesPrice = product.price <= maxPrice;
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)
    const matchesColor =  selectedColors.length === 0 || product.colorNames.some((color) => selectedColors.includes(color))
    const matchesAvailability = !inStockOnly || product.inStock
    return matchesPrice && matchesCategory && matchesColor && matchesAvailability;
  });

  return (
    <main className="shop-page">
      <ShopHeader />

      <div className="shop-content">
        <Filters
        selectedCategories={selectedCategories} 
        setSelectedCategories={setSelectedCategories}
        selectedColors={selectedColors}
        setSelectedColors={setSelectedColors}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        inStockOnly={inStockOnly}
        setInStockOnly={setInStockOnly}
        />
        <ProductGrid products={filteredProducts} />
      </div>
    </main>
  );
}

export default Shop;
