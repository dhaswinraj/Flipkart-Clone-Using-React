import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";


export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("Cart")) || [];
    setCartItems(saved);
  }, []);

  const removeFromCart = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
    localStorage.setItem("Cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("storage"));
  };

  const clearCart = () => {
    localStorage.removeItem("Cart");
    setCartItems([]);
    window.dispatchEvent(new Event("storage"));
  };

  const total = cartItems.reduce((s, it) => s + (it.price || 0), 0);

  const proceed = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty");
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((it, idx) => (
              <div className="cart-row" key={idx}>
                <img src={it.img} alt={it.name} />
                <div className="cart-meta">
                  <div className="cart-name">{it.name}</div>
                  <div className="cart-price">₹{(it.price||0).toLocaleString()}</div>
                  <button className="remove" onClick={() => removeFromCart(idx)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div>Total: <strong>₹{total.toLocaleString()}</strong></div>
            <div className="cart-actions">
              <button className="clear" onClick={clearCart}>Clear Cart</button>
              <button className="checkout" onClick={proceed}>Proceed to Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
