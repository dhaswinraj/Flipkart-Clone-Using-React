import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";


export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const updateCartCount = () => {
      const savedCart = JSON.parse(localStorage.getItem("Cart")) || [];
      setCartCount(savedCart.length);
    };
    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    return () => window.removeEventListener("storage", updateCartCount);
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-left" onClick={() => navigate("/home")} style={{cursor:'pointer'}}>
        <div className="brand">🛍️ Flipkart Clone</div>
      </div>
      <div className="nav-right">
        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/login" className="nav-link">Login</Link>
        <Link to="/cart" className="nav-link">Cart <span className="cart-count">({cartCount})</span></Link>
      </div>
    </nav>
  );
}
