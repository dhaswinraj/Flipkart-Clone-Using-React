import React from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css"


export default function Checkout() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/payment");
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>Payment method</label>
        <select name="pm" required>
          <option value="">Select</option>
          <option value="cod">Cash on Delivery</option>
          <option value="card">Card</option>
          <option value="upi">UPI</option>
        </select>
        <button type="submit" className="confirm">Confirm & Pay</button>
      </form>
    </div>
  );
}
