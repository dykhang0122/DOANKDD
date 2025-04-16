import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const RequireAdmin = ({ children }) => {
  const token = localStorage.getItem("accessToken");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);
    // 👉 Nếu role !== 1 thì không phải admin
    if (decoded.role !== 1) {
      return <Navigate to="/login" replace />;
    }
  } catch (error) {
    console.error("Token không hợp lệ:", error);
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default RequireAdmin;
