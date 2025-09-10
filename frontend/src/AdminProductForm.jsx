import React, { useState, useEffect } from "react";
import API from "./utils/api";
import { motion } from "framer-motion";

export default function AdminProductForm({ fetchProducts, editingProduct, setEditingProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setPrice(editingProduct.price);
      setStock(editingProduct.stock);
      setCategory(editingProduct.category);
    } else {
      setName(""); setPrice(""); setStock(""); setCategory("");
    }
  }, [editingProduct]);

  const submit = async (e) => {
    e.preventDefault();
    if (!name || !price || !stock || !category) return alert("All fields are required");

    const payload = { name, price: Number(price), stock: Number(stock), category };
    setIsSubmitting(true);

    try {
      if (editingProduct) {
        await API.put(`/products/${editingProduct._id}`, payload);
        setEditingProduct(null);
      } else {
        await API.post("/products", payload);
      }
      fetchProducts();
      setName(""); setPrice(""); setStock(""); setCategory("");
    } catch (err) {
      console.error(err);
      alert("Failed to save product");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Animation variants
  const formVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.form 
      onSubmit={submit} 
      className="form"
      variants={formVariants}
      initial="hidden"
      animate="visible"
    >
      <h3 className="mb-4">{editingProduct ? "Edit Product" : "Add Product"}</h3>
      <div className="form-row">
        <div className="form-row">
          <label>Product Name</label>
          <input 
            placeholder="Enter product name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
        </div>
        
        <div className="form-row">
          <label>Price ($)</label>
          <input 
            placeholder="Enter price" 
            type="number" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            required 
          />
        </div>
        
        <div className="form-row">
          <label>Stock Quantity</label>
          <input 
            placeholder="Enter stock quantity" 
            type="number" 
            value={stock} 
            onChange={(e) => setStock(e.target.value)} 
            required 
          />
        </div>
        
        <div className="form-row">
          <label>Category</label>
          <input 
            placeholder="Enter product category" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            required 
          />
        </div>
      </div>
      
      <div className="form-row mt-4">
        <button 
          type="submit" 
          className="button" 
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : editingProduct ? "Update Product" : "Add Product"}
        </button>
        
        {editingProduct && (
          <button 
            type="button" 
            className="button danger" 
            onClick={() => setEditingProduct(null)}
          >
            Cancel
          </button>
        )}
      </div>
    </motion.form>
  );
}
