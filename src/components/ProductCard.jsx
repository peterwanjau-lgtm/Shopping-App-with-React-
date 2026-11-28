import React from 'react'
// import styles from '../styles/ProductCard.module.css'

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p className="category">{product.category}</p>
      <button onClick={() => onAddToCart(product)}>Add to Cart</button>
    </div>
  );
}