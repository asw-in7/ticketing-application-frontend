// components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles, children }) => {
  const user = JSON.parse(localStorage.getItem('my-details'));
  const isExternal = user?.external;

  // If only non-external users should access
  if (allowedRoles.includes('EXTERNAL') && !isExternal) return <Navigate to="/dashboard" />;
  if (!allowedRoles.includes('EXTERNAL') && isExternal) return <Navigate to="/dashboard" />;

  return children;
};

export default ProtectedRoute;
