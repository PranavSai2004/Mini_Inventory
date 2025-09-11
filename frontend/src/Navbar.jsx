import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, signup, logout, isAuthenticated, getCurrentUser, getUserRole } from "./utils/auth";


export default function Navbar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const logout = () => {
    clearAuth();
    navigate("/auth");
  };

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 20px", background: "#0f172a", color: "#fff" }}>
      <div>
        <Link to="/" style={{ color: "#fff", textDecoration: "none", fontWeight: "bold" }}>MiniInventory</Link>
      </div>
      <div>
        <Link to="/" style={{ marginLeft: "12px", color: "#fff" }}>Catalog</Link>
        {user?.role === "admin" && <Link to="/admin" style={{ marginLeft: "12px", color: "#fff" }}>Admin</Link>}
        {user && <Link to="/orders" style={{ marginLeft: "12px", color: "#fff" }}>My Orders</Link>}
        <Link to="/cart" style={{ marginLeft: "12px", color: "#fff", background: "#8B0000", padding: "8px 15px", borderRadius: "6px", textDecoration: "none", fontWeight: "bold" }}>Cart</Link>

        {!user ? (
          <>
            <Link to="/auth" style={{ marginLeft: "12px", color: "#fff" }}>Login/Signup</Link>
          </>
        ) : (
          <>
            <span style={{ marginLeft: "12px" }}>{user.username || user.name}</span>
            <button onClick={logout} style={{ marginLeft: "12px", background: "#0366d6", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "6px", cursor: "pointer" }}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
