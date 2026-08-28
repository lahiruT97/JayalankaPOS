import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                gap: '1rem',
                backgroundColor: 'var(--bg)'
            }}>
                <div className="spinner" style={{ borderTopColor: 'var(--primary)', width: '3rem', height: '3rem', borderWidth: '4px' }}></div>
                <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--sans)', fontWeight: 500 }}>
                    Initializing secure session...
                </p>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Logged in but doesn't have permissions, redirect to home page (POS)
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
