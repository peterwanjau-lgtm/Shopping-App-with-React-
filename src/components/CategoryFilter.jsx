import React from "react";

function CategoryFilter({ selectedCategory, onCategoryChange }) {
  const categories = ["All", "Electronics", "Clothing", "Food"];

  return (
    <div className="category-filter">
      <h3>Filter by Category</h3>

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          style={{
            margin: "5px",
            backgroundColor:
              selectedCategory === category ? "blue" : "gray",
            color: "white",
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;