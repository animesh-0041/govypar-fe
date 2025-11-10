// PrivateRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ element, ...rest }) => {
  // Retrieve token from localStorage
  const token = localStorage.getItem('token');

  // Check if the token is present
  const isAuthenticated = !!token;

  return isAuthenticated ? element : <Navigate to="/signin" />;
};

export default PrivateRoute;
