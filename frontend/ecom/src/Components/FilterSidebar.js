function FilterSidebar({ prices, sizes }) {
  return (
    <div className="filter-sidebar">

      {/* Price Filter */}
      <div className="filter-section">
        <h3>Price</h3>

        {prices.map((p, index) => (
          <label key={index} className="filter-option">
            <input type="checkbox" />
            {p}
          </label>
        ))}

      </div>

      {/* Size Filter */}
      <div className="filter-section">
        <h3>Size</h3>

        {sizes.map((s, index) => (
          <label key={index} className="filter-option">
            <input type="checkbox" />
            {s}
          </label>
        ))}

      </div>

    </div>
  );
}

export default FilterSidebar;