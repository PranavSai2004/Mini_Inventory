// src/components/ProtectedRoute.jsx
import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { login, signup, logout, isAuthenticated, getCurrentUser, getUserRole } from "../utils/auth";



const ProtectedRoute = ({ children, requiredRole }) => {
  const location = useLocation();
  const userRole = getUserRole();
  const authenticated = isAuthenticated();

  // If not authenticated, redirect to login
  if (!authenticated) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  // If role is required and user doesn't have it, redirect to appropriate dashboard
  if (requiredRole && userRole !== requiredRole) {
    // If user is not admin but tries to access admin routes, redirect to user dashboard
    if (requiredRole === 'admin' && userRole === 'user') {
      return <Navigate to="/user" replace />;
    }
    // If admin tries to access user routes, let them (admins can see user views)
    if (requiredRole === 'user' && userRole === 'admin') {
      return children;
    }
  }

  // If authenticated and has required role (or no specific role required), render children
  return children;
};

export default ProtectedRoute;