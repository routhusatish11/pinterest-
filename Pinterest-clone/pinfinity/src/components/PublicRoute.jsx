import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function PublicRoute({ children }) {
  const { currentUser, loading } = useAuth();

  if (loading) return null; // or a loading spinner

  // If user is logged in, redirect to home
  if (currentUser) {
    return <Navigate to="/home" replace />;
  }

  return children;
}

export default PublicRoute;
