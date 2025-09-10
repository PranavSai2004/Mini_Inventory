import React, { useEffect, useState } from "react";
import API from "./utils/api";
import AdminProductForm from "./AdminProductForm";
import { motion } from "framer-motion";

import { logout } from "./auth";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  const handleLogout = () => {
    logout();
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <motion.div 
      className="container fade-in"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="nav">
        <h1 className="text-xl font-bold">MINI - INVENTORY</h1>
        <button onClick={handleLogout} className="button danger">Logout</button>
      </div>
      
      <h2 className="text-center text-2xl font-bold mb-6">Admin Dashboard</h2>
      
      <AdminProductForm
        fetchProducts={fetchProducts}
        editingProduct={editingProduct}
        setEditingProduct={setEditingProduct}
      />



      <h3 className="text-xl font-semibold mb-4 mt-8">Products</h3>
      {loading ? (
        <p className="text-center">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-center">No products found. Add some products above.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td>{product.name}</td>
              <td>${product.price}</td>
              <td className={product.stock < 10 ? "low-stock" : ""}>
                {product.stock}
              </td>
              <td>
                <button
                  onClick={() => setEditingProduct(product)}
                  className="button"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(product._id)}
                  className="button danger"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      )}
    </motion.div>
  );
}
