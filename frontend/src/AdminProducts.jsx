import React, { useState } from "react";
import AdminProductForm from "./AdminProductForm";
import API from "./utils/api";

export default function AdminProducts({ products, refresh }) {
  const [editingId, setEditingId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  const remove = async (id) => { if(confirm("Are you sure you want to delete this product?")) { await API.delete(`/products/${id}`); refresh(); } };

  return (
    <div>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <h3>Manage Products</h3>
        <button className="button" onClick={()=>setEditingProduct({})}>Add Product</button>
      </div>

      {editingProduct && <AdminProductForm fetchProducts={refresh} editingProduct={editingProduct} setEditingProduct={setEditingProduct} />}

      <div className="grid" style={{marginTop:12}}>
        {products.map(p => (
          <div className="card" key={p._id}>
            <h4>{p.name}</h4>
            <p>Category: {p.category}</p>
            <p>Price: ₹{p.price}</p>
            <p>Stock: {p.stock < 10 ? <span style={{color:"red"}}>{p.stock} (Low)</span> : p.stock}</p>
            <div style={{display:"flex", gap:6}}>
              <button onClick={()=>setEditingProduct(p)}>Edit</button>
              <button onClick={()=>remove(p._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
