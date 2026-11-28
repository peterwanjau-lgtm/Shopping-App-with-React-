import './App.css';
import React, { useState } from "react";
import ProductList from "./components/ProductList";
import DarkModeToggle from "./components/DarkModeToggle";
import Cart from "./components/Cart";
// import CategoryFilter from "./components/CategoryFilter";

const PRODUCTS = [
  { id: 1, name: "Milk", category: "Dairy" },
  { id: 2, name: "Cheese", category: "Dairy" },
  { id: 3, name: "Apples", category: "Produce" },
  { id: 4, name: "Bananas", category: "Produce" },
  { id: 5, name: "Bread", category: "Bakery" },
  { id: 6, name: "Croissant", category: "Bakery" },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");

  const addToCart = (product) => {
    setCart((prev) =>
      prev.some((item) => item.id === product.id) ? prev : [...prev, product]
    );
  };

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

      <ProductList
        products={PRODUCTS}
        category={category}
        setCategory={setCategory}
        onAddToCart={addToCart}
      />

      <Cart cart={cart} />
    </div>
  );
}
