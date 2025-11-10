import React from "react";
import { useNavigate } from "react-router-dom";


export default function Success() {
  const navigate = useNavigate();
  return (
    <div className="success">
      <h2>✅ Order Successful</h2>
      <p>Thanks — your order is placed.</p>
      <button onClick={() => navigate("/home")}>Continue Shopping</button>
    </div>
  );
}
