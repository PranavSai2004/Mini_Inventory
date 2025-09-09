// src/auth.js
import { setAuth, clearAuth } from "./utils/auth";

// Login API call
export async function login(credentials) {
  const response = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Login failed");
  }

  const data = await response.json();
  // Store auth data in localStorage
  setAuth(data.token, data.user);
  return data; // returns { token, user: { id, name, email, role } }
}

// Signup API call
export async function signup(userData) {
  try {
    console.log("Sending signup request to backend:", userData);
    
    const response = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    console.log("Signup response status:", response.status);
    
    const data = await response.json().catch(() => {
      console.error("Failed to parse response");
      throw new Error("Server response was not in the expected format");
    });

    if (!response.ok) {
      console.error("Signup error data:", data);
      throw new Error(
        data.message || 
        data.error || 
        `Signup failed with status ${response.status}`
      );
    }

    console.log("Signup success:", data);
    return data;
  } catch (error) {
    console.error("Signup exception:", error);
    if (error.message.includes("fetch")) {
      throw new Error("Unable to connect to the server. Please check your internet connection.");
    }
    throw error;
  }
}

// Logout function
export function logout() {
  clearAuth();
  window.location.href = "/auth";
}

// Check if user is authenticated
export function isAuthenticated() {
  return localStorage.getItem("token") !== null;
}

// Get user role
export function getUserRole() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  return user.role || "user";
}
