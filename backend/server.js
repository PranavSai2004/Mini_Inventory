// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import productRoutes from "./routes/productRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();
const app = express();

// ✅ Allowed origins (update your deployed frontend URL)
const allowedOrigins = [
  "http://localhost:3000", // local frontend
  "https://mini-inventory-project.vercel.app" // deployed frontend
];

// ✅ Configure CORS
app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true); // Postman or curl requests
    if (allowedOrigins.includes(origin)) callback(null, true);
    else callback(new Error(`CORS policy does not allow access from ${origin}`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Body parser
app.use(express.json());

// Test route
app.get("/", (req, res) => res.send("Backend is running!"));

// Routes
app.use("/api/products", productRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Atlas connected"))
  .catch(err => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// Server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// Global error handling
process.on("unhandledRejection", err => {
  console.error(`Logged Error: ${err.message}`);
  server.close(() => process.exit(1));
});

process.on("uncaughtException", err => {
  console.error(`Uncaught Exception: ${err.message}`);
  server.close(() => process.exit(1));
});
