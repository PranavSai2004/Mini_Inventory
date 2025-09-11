// src/AuthPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, signup, logout, isAuthenticated, getCurrentUser, getUserRole } from "./utils/auth";

import { motion } from "framer-motion";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const [error, setError] = useState("");

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (isLogin) {
        if (!form.email || !form.password) {
          setError("Please fill in all required fields");
          return;
        }

        // Inside handleSubmit (login part)
const res = await login(form.email, form.password);
localStorage.setItem("token", res.token);
localStorage.setItem("user", JSON.stringify(res.user)); // 🔑 Needed for getCurrentUser()


        // Redirect based on role
        if (res.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/user");
        }
        setError(""); // Clear any previous errors on success
      } else {
        // Validate form data
        if (!form.name || !form.email || !form.password) {
          setError("Please fill in all required fields");
          return;
        }

        if (!validateEmail(form.email)) {
          setError("Please enter a valid email address");
          return;
        }

        if (!validatePassword(form.password)) {
          setError("Password must be at least 6 characters long");
          return;
        }
        
        // Add role to form data for signup
        const userData = { ...form, role: isAdmin ? "admin" : "user" };
        console.log("Sending signup data:", userData);
        
        await signup(userData.name, userData.email, userData.password, userData.role);

        alert("Signup successful! Please login.");
        localStorage.setItem("user", JSON.stringify(res.user));

        setIsLogin(true);
        setForm({ email: "", password: "", name: "" });
        setError(""); // Clear any previous errors on success
      }
    } catch (err) {
      console.error("Authentication error:", err);
      setError(err.message || "Authentication failed");
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const formVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { delay: 0.2, duration: 0.5 }
    }
  };

  return (
    <motion.div 
      className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h1 className="text-4xl font-bold mb-8 tracking-wider">MINI - INVENTORY</h1>
      
      <motion.div 
        className="bg-white text-black p-8 rounded-lg shadow-2xl w-full max-w-md"
        variants={formVariants}
      >
        <h2 className="text-3xl font-bold mb-6 text-center border-b pb-3">
          {isLogin ? "Login" : "Sign Up"}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
              {error}
            </div>
          )}
          {!isLogin && (
            <div className="form-row">
              <label className="block text-sm font-medium">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>
          )}
          
          <div className="form-row">
            <label className="block text-sm font-medium">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>
          
          <div className="form-row">
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>
          
          {!isLogin && (
            <div className="flex items-center mt-2">
              <input
                type="checkbox"
                id="isAdmin"
                checked={isAdmin}
                onChange={() => setIsAdmin(!isAdmin)}
                className="mr-2 h-4 w-4"
              />
              <label htmlFor="isAdmin" className="text-sm">Register as Admin</label>
            </div>
          )}
          
          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-md font-medium hover:bg-gray-800 transition-colors mt-4"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
          
          <div className="text-center mt-4 text-sm">
            {isLogin ? (
              <p>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className="text-black font-medium underline"
                >
                  Sign Up
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className="text-black font-medium underline"
                >
                  Login
                </button>
              </p>
            )}
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
