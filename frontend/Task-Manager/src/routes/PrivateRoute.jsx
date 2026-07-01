import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';

// Example user roles (for testing, replace with actual logic)
const currentUserRole = "admin"; // or "user"

const PrivateRoute = ({ allowedRoles }) => {
  if (allowedRoles.includes(currentUserRole)) {
    return <Outlet />;
  } else {
    return <Navigate to="/login" replace />;
  }
};

export default PrivateRoute;
