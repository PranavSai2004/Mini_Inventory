import express from "express";
import Transaction from "../models/Transaction.js";
import Product from "../models/Product.js";

const router = express.Router();

// Create a transaction
router.post("/", async (req, res) => {
  try {
    const { productId, quantity, userId } = req.body;

    const product = await Product.findById(productId);
    if (!product || product.stock < quantity) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    product.stock -= quantity;
    await product.save();

    const transaction = new Transaction({
      user: userId,
      product: productId,
      quantity,
    });
    await transaction.save();

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all transactions (admin)
router.get("/", async (req, res) => {
  const transactions = await Transaction.find()
    .populate("user", "username")
    .populate("product", "name");
  res.json(transactions);
});

export default router;
