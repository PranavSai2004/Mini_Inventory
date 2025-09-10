import express from "express";
import { createProduct, deleteProduct, getProduct, listProducts, lowStock, updateProduct } from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all products
router.get("/", protect, listProducts);

// Add product (admin)
router.post("/", protect, createProduct);

// Update product (admin)
router.put("/:id", protect, updateProduct);

// Delete product (admin)
router.delete("/:id", protect, deleteProduct);

// Get product statistics for visualization


export default router;
