import React, { useState, useEffect } from "react";
import API from "./utils/api";
import { motion } from "framer-motion";
import { logout } from "./auth";
import { Link } from "react-router-dom";
import { getCurrentUser } from "./utils/auth";

const UserDashboard = () => {
  const user = getCurrentUser();
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart") || "[]"));
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("All");
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add product to cart
  const addToCart = async (product) => {
    const updatedCart = [...cart];
    const idx = updatedCart.findIndex((item) => item.productId === product._id);
    if (idx >= 0) updatedCart[idx].quantity += 1;
    else updatedCart.push({ 
      productId: product._id, 
      name: product.name, 
      price: product.price, 
      quantity: 1, 
      maxQuantity: product.stock // Store the max available quantity
    });
    
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert(`${product.name} added to cart!`);

    // Update stock on the backend
    try {
      await API.put(`/products/${product._id}`, { stock: product.stock - 1 });
      fetchProducts(); // Re-fetch products to update stock display
    } catch (err) {
      console.error("Failed to update stock:", err);
      alert("Failed to update product stock.");
    }
  };

  // Filter products by category
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category).filter(Boolean)))];
  const displayedProducts = filter === "All" ? products : products.filter((p) => p.category === filter);
  
  // Handle logout
  const handleLogout = () => {
    logout();
    window.location.href = "/auth";
  };

  return (
    <motion.div 
      className="container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <nav className="nav">
        <h1 className="text-xl font-bold">MINI-INVENTORY</h1>
        {user && <span className="text-white">Welcome, {user.name}!</span>}
        <div className="flex items-center gap-3">
          <Link to="/cart" className="button">
            Cart {cart.length > 0 && <span className="badge">{cart.length}</span>}
          </Link>
          <button onClick={handleLogout} className="button danger">Logout</button>
        </div>
      </nav>
      
      <h2 className="text-lg mb-4">User Dashboard</h2>

      {loading && <p className="text-center py-4">Loading products...</p>}

      {/* Category Filter */}
      <div className="mb-4 flex items-center">
        <label className="mr-3 font-medium">Filter by category: </label>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          className="select min-w-[150px]"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      {displayedProducts.length === 0 ? (
        <p className="text-center py-8 text-lg">No products available.</p>
      ) : (
        <div className="product-grid">
          {displayedProducts.map((p) => (
            <motion.div 
              key={p._id} 
              className="product-card"
              variants={itemVariants}
            >
              <h3 className="mb-2">{p.name}</h3>
              <p className="mb-1">Category: {p.category || "Uncategorized"}</p>
              <p className="mb-1">Price: ${p.price}</p>
              <p className="mb-2">Stock: {p.stock}</p>
              <button
                onClick={() => addToCart(p)}
                disabled={p.stock <= 0}
                className={`button ${p.stock <= 0 ? 'disabled' : ''}`}
              >
                {p.stock > 0 ? "Add to Cart" : "Out of Stock"}
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default UserDashboard;
