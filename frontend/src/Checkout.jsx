import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./utils/api";

export default function Checkout() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty.");
      return;
    }

    try {
      setLoading(true);
      const items = cart.map(item => ({ productId: item.productId, quantity: item.quantity }));
      await API.post("/orders", { items });
      localStorage.removeItem("cart");
      alert("Order placed successfully!");
      navigate("/orders");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cart.map((item, i) => (
              <li key={i}>
                {item.name} - ₹{item.price} x {item.quantity}
              </li>
            ))}
          </ul>
          <p><strong>Total: ₹{total}</strong></p>
          <button onClick={placeOrder} disabled={loading} style={{ background: "#0366d6", color: "#fff", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: loading ? "not-allowed" : "pointer" }}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </>
      )}
    </div>
  );
}
