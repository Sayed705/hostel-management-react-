import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, role } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    const defaultRoute =
      role === "admin" ? "/admin" : role === "clerk" ? "/clerk" : "/student";
    return <Navigate to={defaultRoute} replace />;
  }

  return children;
};

export default ProtectedRoute;
