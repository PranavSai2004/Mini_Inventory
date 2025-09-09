import React, { useState } from "react";
import API from "./utils/api";

const ProductForm = ({ fetchProducts, fetchLowStock, fetchTransactions }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Product name is required");
      return;
    }
    try {
      setLoading(true);

      // Add product
      const productRes = await API.post("/products", {
        name,
        category,
        quantity: Number(quantity),
        price: Number(price),
      });

      // Log transaction
      await API.post("/transactions", {
        action: "Added",
        name,
        quantity: Number(quantity),
      });

      // Reset form
      setName("");
      setCategory("");
      setQuantity(0);
      setPrice(0);

      // Refresh dashboard data
      fetchProducts();
      fetchLowStock();
      fetchTransactions();

      alert("Product added successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ margin: "20px 0", display: "flex", gap: "10px", flexWrap: "wrap" }}
    >
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button
        type="submit"
        style={{
          background: "#0088FE",
          color: "#fff",
          border: "none",
          padding: "5px 10px",
          cursor: "pointer",
        }}
        disabled={loading}
      >
        {loading ? "Adding..." : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;
