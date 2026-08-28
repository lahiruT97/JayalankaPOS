import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import PosPage from './pages/PosPage';
import StoresPage from './pages/StoresPage';
import AboutPage from './pages/AboutPage';
import './App.css';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="app-wrapper">
                    {/* The Navbar will automatically hide if the user is not logged in */}
                    <Navbar />
                    
                    <Routes>
                        {/* Public Route */}
                        <Route path="/login" element={<LoginPage />} />

                        {/* Protected Routes */}
                        <Route 
                            path="/" 
                            element={
                                <ProtectedRoute>
                                    <PosPage />
                                </ProtectedRoute>
                            } 
                        />
                        
                        <Route 
                            path="/stores" 
                            element={
                                <ProtectedRoute allowedRoles={['Admin']}>
                                    <StoresPage />
                                </ProtectedRoute>
                            } 
                        />
                        
                        <Route 
                            path="/about" 
                            element={
                                <ProtectedRoute>
                                    <AboutPage />
                                </ProtectedRoute>
                            } 
                        />

                        {/* Fallback Route */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;