import { categories, colors } from "../../../data/filterOptions";
import "./Filters.css";

function Filters({
  selectedCategories ,
  setSelectedCategories ,
  selectedColors ,
  setSelectedColors,
  maxPrice,
  setMaxPrice,
  inStockOnly,
  setInStockOnly,
}) {

  return (
    <aside className="filters">

      <div className="filters-header">
        <h2>Filter</h2>
        <button className="clear-filters">Clear All</button>
      </div>

      {/* Price Range */}
      <section className="filter-section">
        <h3>Price Range</h3>

        <input
          type="range"
          min="0"
          max="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />

        <div className="price-values">
          <span>$0</span>
          <span>${maxPrice}</span>
          <span>$500</span>
        </div>
      </section>

      {/* Category */}
      <section className="filter-section">
        <h3>Category</h3>

        <div className="filter-options">
          {categories.map((category) => (
            <label key={category} className="filter-option">
              <input
                type="checkbox"
                name="category"
                value={category}
                checked={selectedCategories.includes(category)}
                onChange={(event) => {
                  event.target.checked ? 
                  setSelectedCategories([...selectedCategories,category]) :
                  setSelectedCategories(
                    selectedCategories.filter((item) => item !== category)
                  )
                }}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Color */}
      <section className="filter-section">
        <h3>Color</h3>

        <div className="color-options">
          {colors.map((color) => (
            <label key={color.name} className="color-option">
              <input
                type="checkbox"
                name="color"
                value={color.name}
                checked={selectedColors.includes(color.name)}
                onChange={(event) => {
                  event.target.checked ? setSelectedColors([...selectedColors,color.name]) :
                  setSelectedColors(
                    selectedColors.filter((item) => item !== color.name)
                  )
                }}
              />

              <span
                className="color-circle"
                style={{ backgroundColor: color.value }}
              ></span>

              <span>{color.name}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Availability */}
      <section className="filter-section">
        <h3>Availability</h3>

        <label className="filter-option">
          <input type="checkbox" name="availability" 
          checked={inStockOnly}
          onChange={(event) => 
            event.target.checked ? setInStockOnly(true) : setInStockOnly(false)
          }
          />
          <span>In stock only</span>
        </label>
      </section>

    </aside>
  );
}

export default Filters;
