// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Intro from "./Intro";
import AuthPage from "./AuthPage";
import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";
import Cart from "./Cart";
import ProtectedRoute from "./components/ProtectedRoute";
import { login, signup, logout, isAuthenticated, getCurrentUser, getUserRole } from "./utils/auth";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Intro />} />
      <Route 
        path="/auth" 
        element={
          isAuthenticated() ? 
            (getUserRole() === "admin" ? <Navigate to="/admin" /> : <Navigate to="/user" />) : 
            <AuthPage />
        } 
      />
      <Route path="/user" element={
          <ProtectedRoute requiredRole="user">
            <UserDashboard />
          </ProtectedRoute>
        } 
      />
      <Route path="/cart" element={
          <ProtectedRoute requiredRole="user">
            <Cart />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
