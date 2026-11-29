import { useState } from "react";
import { categories, colors } from "../../../data/filterOptions";
import "./Filters.css";

function Filters() {
  const [price, setPrice] = useState(250);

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
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />

        <div className="price-values">
          <span>$0</span>
          <span>${price}</span>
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
          <input type="checkbox" name="availability" />
          <span>In stock only</span>
        </label>
      </section>

    </aside>
  );
}

export default Filters;
