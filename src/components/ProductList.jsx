import React from 'react'
import ProductCard from './ProductCard'


const CATEGORIES = ["All", "Dairy", "Produce", "Bakery"];

export default function ProductList({
  products,
  category,
  setCategory,
  onAddToCart,
}) {
  const filtered =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <section>
      <div className="filter-row">
      <label htmlFor="category">Category: </label>
      <select
        id="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select></div>

      <h2>Products</h2>
      <div className="product-grid">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}