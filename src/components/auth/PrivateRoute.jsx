import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("accessToken");

  if (!token) {
    // Jika belum login → redirect ke halaman login
    return <Navigate to="/login" replace />;
  }

  // Jika sudah login → tampilkan halaman anak (children)
  return children;
}
