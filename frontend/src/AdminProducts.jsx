import React, { useState } from "react";
import API from "./utils/api";

export default function AdminProducts({ products, refresh }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name:"", category:"", stock:0, price:0 });

  const startEdit = (p) => { setEditingId(p._id); setForm({ name:p.name, category:p.category, stock:p.stock, price:p.price }); };
  const save = async (id) => {
    await API.put(`/products/${id}`, form);
    setEditingId(null);
    refresh();
  };
  const remove = async (id) => { if(!confirm("Delete?")) return; await API.delete(`/products/${id}`); refresh(); };

  const create = async () => {
    const name = prompt("Product name?");
    if (!name) return;
    await API.post("/products", { name, category:"Uncategorized", stock:1, price:0 });
    refresh();
  };

  return (
    <div>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <h3>Manage Products</h3>
        <button className="button" onClick={create}>Add Product</button>
      </div>

      <div className="grid" style={{marginTop:12}}>
        {products.map(p => (
          <div className="card" key={p._id}>
            {editingId === p._id ? <>
              <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
              <input value={form.category} onChange={e=>setForm({...form,category:e.target.value})} />
              <input type="number" value={form.stock} onChange={e=>setForm({...form,stock:Number(e.target.value)})} />
              <input type="number" value={form.price} onChange={e=>setForm({...form,price:Number(e.target.value)})} />
              <div><button className="button" onClick={()=>save(p._id)}>Save</button><button onClick={()=>setEditingId(null)}>Cancel</button></div>
            </> : <>
              <h4>{p.name}</h4>
              <p>Category: {p.category}</p>
              <p>Price: ₹{p.price}</p>
              <p>Stock: {p.stock < 10 ? <span style={{color:"red"}}>{p.stock} (Low)</span> : p.stock}</p>
              <div style={{display:"flex", gap:6}}>
                <button onClick={()=>startEdit(p)}>Edit</button>
                <button onClick={()=>remove(p._id)}>Delete</button>
              </div>
            </>}
          </div>
        ))}
      </div>
    </div>
  );
}
