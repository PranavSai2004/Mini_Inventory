import API from "./utils/api";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { login, signup, logout, isAuthenticated, getCurrentUser, getUserRole } from "./utils/auth";

import React, { useState, useEffect } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);
  
  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(savedCart);
  }, []);
  
  // Remove item from cart
  const removeFromCart = (productId) => {
    const updatedCart = cart.filter(item => item.productId !== productId);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };
  
  // Update quantity
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    const updatedCart = cart.map(item => 
      item.productId === productId ? {...item, quantity: newQuantity} : item
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };
  
  // Calculate total
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  
  // Handle checkout
  const handleCheckout = async () => {
    try {
      for (const item of cart) {
        await API.put(`/products/${item.productId}`, { stock: item.maxQuantity - item.quantity });
      }
      setCart([]);
      localStorage.removeItem("cart");
      alert("Checkout successful!");
      window.location.href = "/user";
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Checkout failed. Please try again.");
    }
  };

  // Handle logout
  const handleLogout = () => {
    logout();
    window.location.href = "/auth";
  };
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3 }
    }
  };
  
  return (
    <motion.div
      className="container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <nav className="nav">
        <h1 className="text-xl">MINI-INVENTORY</h1>
        <div>
          <Link to="/user" className="button mr-2">Products</Link>
          <button onClick={handleLogout} className="button danger">Logout</button>
        </div>
      </nav>
      
      <h2 className="text-lg mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <div className="text-center py-4">
          <p className="mb-4">Your cart is empty</p>
          <Link to="/user" className="button">Browse Products</Link>
        </div>
      ) : (
        <>
          <table className="product-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.productId}>
                  <td>{item.name}</td>
                  <td>${item.price}</td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      max={item.maxQuantity || 100}
                      value={item.quantity}
                      className="input-sm"
                      onChange={(e) =>
                        updateQuantity(item.productId, Math.min(Number(e.target.value), item.maxQuantity || 100))
                      }
                    />
                  </td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="button danger small"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-right mt-4">
            <h3 className="text-lg font-bold">Total: ${cartTotal.toFixed(2)}</h3>
            <button onClick={handleCheckout} className="button primary mt-2">Checkout</button>
          </div>
        </>
      )}
    </motion.div>
  );
}
