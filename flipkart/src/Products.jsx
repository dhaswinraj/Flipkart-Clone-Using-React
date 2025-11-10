import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Products.css";

export default function Products() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("Cart")) || [];
    setCartCount(savedCart.length);

    const updateCartCount = () => {
      const updatedCart = JSON.parse(localStorage.getItem("Cart")) || [];
      setCartCount(updatedCart.length);
    };
    window.addEventListener("storage", updateCartCount);
    return () => window.removeEventListener("storage", updateCartCount);
  }, []);

  const products = [
    { name: "iPhone 15", price: 59999, img: "https://m.media-amazon.com/images/I/31Q14qzdoZL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "Samsung Galaxy S24", price: 64999, img: "https://m.media-amazon.com/images/I/41h2alWH8ML._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "MacBook Air M2", price: 119999, img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mba13-midnight-cto-hero-202503?wid=400&hei=400" },
    { name: "OnePlus 12", price: 57999, img: "https://m.media-amazon.com/images/I/61Io5-ojWUL._SX679_.jpg" },
    { name: "Google Pixel 8", price: 72999, img: "https://m.media-amazon.com/images/I/41suocIFDCL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "ASUS ROG Zephyrus G14", price: 139999, img: "https://m.media-amazon.com/images/I/71OkP3ps6HL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "Samsung Galaxy A53", price: 28000, img: "https://m.media-amazon.com/images/I/81Zxb8yAx-L._SX679_.jpg" },
    { name: "iPhone 17 Pro", price: 135000, img: "https://m.media-amazon.com/images/I/618vU2qKXQL._SX679_.jpg" },
  ];

  const addToCart = (product) => {
    const existing = JSON.parse(localStorage.getItem("Cart")) || [];
    existing.push(product);
    localStorage.setItem("Cart", JSON.stringify(existing));

    window.dispatchEvent(new Event("storage"));
    alert(`${product.name} added to cart`);
  };

  return (
      <div className="Products">
      <div className="nav-right">
        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/login" className="nav-link">Login</Link>
        <Link to="/cart" className="nav-link">
          Cart <span className="cart-count">({cartCount})</span>
        </Link>
      </div>

      <h1 className="page-title">Top Picks</h1>
      <div className="product-grid">
        {products.map((p, i) => (
          <div className="product-card" key={i}>
            <img src={p.img} alt={p.name} />
            <div className="product-info">
              <div className="prod-name">{p.name}</div>
              <div className="prod-price">₹{p.price.toLocaleString()}</div>
              <button className="add-btn" onClick={() => addToCart(p)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
