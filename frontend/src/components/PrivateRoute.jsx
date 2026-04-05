import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    // Check if the user is authenticated by looking for the JWT token
    const token = localStorage.getItem('token');

    // If there is no token, redirect to the login page
    // We use "replace" to prevent the user from going back to the protected route via the browser's back button
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // React Router v6 supports two paradigms:
    // 1. Wrapping children: <PrivateRoute><Dashboard /></PrivateRoute>
    // 2. Using it as a layout route wrapper: <Route element={<PrivateRoute />}><Route ... /></Route>
    // This implementation elegantly supports both.
    return children ? children : <Outlet />;
};

export default PrivateRoute;
