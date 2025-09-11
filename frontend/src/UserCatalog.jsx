import React, { useEffect, useState } from "react";
import API from "./utils/api";
import { login, signup, logout, isAuthenticated, getCurrentUser, getUserRole } from "./utils/auth";


export default function UserCatalog(){
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")||"[]"));

  const fetch = async () => {
    const res = await API.get("/products", { params: { q, category: cat }});
    setProducts(res.data);
  };

  useEffect(()=>{ fetch(); }, [q, cat]);

  const addToCart = (p) => {
    const c = [...cart];
    const idx = c.findIndex(i => i.productId === p._id);
    if (idx >= 0) c[idx].quantity++;
    else c.push({ productId: p._id, name: p.name, price: p.price, quantity: 1 });
    setCart(c); localStorage.setItem("cart", JSON.stringify(c));
    alert("Added to cart");
  };

  const categories = Array.from(new Set(products.map(p=>p.category).filter(Boolean)));

  return (
    <div className="container">
      <h2>Products</h2>
      <div style={{display:"flex", gap:8, marginBottom:12}}>
        <input placeholder="Search" value={q} onChange={e=>setQ(e.target.value)} />
        <select value={cat} onChange={e=>setCat(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid">
        {products.map(p => (
          <div className="card" key={p._id}>
            <h3>{p.name}</h3>
            <p>Category: {p.category || "Uncategorized"}</p>
            <p>Price: ₹{p.price}</p>
            <p>Stock: {p.quantity}</p>
            <div style={{display:"flex", gap:8}}>
              <button className="button" onClick={()=>addToCart(p)} disabled={p.quantity===0}>Add to cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
