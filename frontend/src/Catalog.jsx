import React, { useEffect, useState } from "react";
import API from "./utils/api";

export default function Catalog({ addToCart }) {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
      {products.map((p) => (
        <div key={p._id} style={{ border: "1px solid #ddd", padding: "12px", width: "200px" }}>
          <h4>{p.name}</h4>
          <p>Price: ₹{p.price}</p>
          <p style={{ color: p.stock < 5 ? "red" : "black" }}>
            Stock: {p.stock} {p.stock < 5 && "(Low)"}
          </p>
          <button
            disabled={p.stock === 0}
            onClick={() => addToCart(p)}
          >
            {p.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      ))}
    </div>
  );
}
