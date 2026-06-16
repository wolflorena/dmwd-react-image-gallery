import "./FilterBar.css";

const FilterBar = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="filter-bar" role="group" aria-label="Filter by category">
      {categories.map((category) => (
        <button
          key={category}
          className={`filter-btn ${activeCategory === category ? "active" : ""}`}
          onClick={() => onCategoryChange(category)}
          aria-label={`Filter by ${category}`}
          aria-pressed={activeCategory === category}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
