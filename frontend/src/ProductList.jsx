import React, { useState } from "react";
import API from "./utils/api";

const ProductList = ({ products, fetchProducts, fetchLowStock, fetchTransactions }) => {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", category: "", quantity: 0, price: 0 });
  const [loadingId, setLoadingId] = useState(null);

  const startEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      category: p.category || "",
      quantity: p.quantity,
      price: p.price,
    });
  };

  const saveEdit = async (id) => {
    try {
      setLoadingId(id);
      const oldProduct = products.find((p) => p._id === id);

      // Update product
      await API.put(`/products/${id}`, {
        name: form.name,
        category: form.category,
        quantity: Number(form.quantity),
        price: Number(form.price),
      });

      // Log transaction
      await API.post("/transactions", {
        action: "Updated",
        name: form.name,
        quantity: Number(form.quantity) - oldProduct.quantity,
      });

      setEditingId(null);
      fetchProducts();
      fetchLowStock();
      fetchTransactions();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to update product");
    } finally {
      setLoadingId(null);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      setLoadingId(id);
      const p = products.find((prod) => prod._id === id);

      await API.delete(`/products/${id}`);

      // Log transaction
      await API.post("/transactions", {
        action: "Deleted",
        name: p.name,
        quantity: p.quantity,
      });

      fetchProducts();
      fetchLowStock();
      fetchTransactions();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to delete product");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div>
      <h2>Products</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((p) => (
          <li
            key={p._id}
            style={{
              marginBottom: "10px",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "5px",
            }}
          >
            {editingId === p._id ? (
              <>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                />
                <input
                  type="number"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                />
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
                <button onClick={() => saveEdit(p._id)} disabled={loadingId === p._id}>
                  {loadingId === p._id ? "Saving..." : "Save"}
                </button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span>
                  <strong>{p.name}</strong> ({p.category || "Uncategorized"}) - {p.quantity} pcs - ₹
                  {p.price}
                </span>
                <button onClick={() => startEdit(p)} style={{ marginLeft: "10px" }}>
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(p._id)}
                  style={{ marginLeft: "5px" }}
                  disabled={loadingId === p._id}
                >
                  {loadingId === p._id ? "Deleting..." : "Delete"}
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
