import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Products from "../products";
import Cart from "../cart";
import Checkout from "../checkout";
import Payment from "../Payment";
import Success from "../success";
import Login from "../login";

export default function AppRouter() {
  return (
    <>
      {/* <Header /> */}
      <Routes>
        
        <Route path="/" element={<Products />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}
