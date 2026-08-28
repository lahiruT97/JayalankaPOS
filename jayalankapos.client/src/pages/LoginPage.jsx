import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Eye, EyeOff, LogIn, AlertCircle, Sun, Moon } from 'lucide-react';

const LoginPage = () => {
    const { login, user, theme, toggleTheme } = useAuth();
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // If user is already logged in, redirect them immediately to home (POS)
    React.useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username || !password) {
            setError('Please fill in both fields.');
            return;
        }

        setError('');
        setIsSubmitting(true);

        try {
            await login(username, password);
            navigate('/');
        } catch (err) {
            setError(err.message || 'Invalid username or password.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Helper function to auto-fill for testing/learning
    const handleQuickLogin = (role) => {
        if (role === 'admin') {
            setUsername('admin');
            setPassword('admin123');
        } else {
            setUsername('user');
            setPassword('user123');
        }
        setError('');
    };

    const bgOverlay = theme === 'dark'
        ? 'linear-gradient(rgba(9, 13, 22, 0.88), rgba(16, 23, 38, 0.94))'
        : 'linear-gradient(rgba(241, 245, 249, 0.88), rgba(219, 234, 254, 0.94))';

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            backgroundImage: `${bgOverlay}, url("/mill_background.jpg")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            padding: '1.5rem',
            position: 'relative',
            transition: 'background-image 0.3s ease'
        }}>
            {/* Top-Right Theme Toggle */}
            <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
                <button 
                    onClick={toggleTheme} 
                    className="theme-toggle-btn"
                    title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                >
                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
            </div>

            <div className="glass-card animate-slide-up" style={{
                width: '100%',
                maxWidth: '440px',
                padding: '2.5rem 2rem',
                textAlign: 'center',
                border: '1px solid var(--surface-border)'
            }}>
                {/* Brand Circular Logo */}
                <div style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
                    <img 
                        src="/brand_logo.jpg" 
                        alt="Jayalanka Grinding Mills Logo" 
                        style={{
                            width: '105px',
                            height: '105px',
                            borderRadius: '50%',
                            boxShadow: 'var(--shadow-lg)',
                            border: '3px solid var(--accent)'
                        }}
                    />
                </div>

                <h1 style={{ 
                    fontSize: '1.75rem', 
                    fontFamily: 'var(--heading)',
                    fontWeight: 700, 
                    color: 'var(--text-h)',
                    marginBottom: '0.25rem' 
                }}>
                    Welcome Back
                </h1>
                <p style={{ 
                    color: 'var(--text-muted)', 
                    fontSize: '0.9rem',
                    marginBottom: '2rem' 
                }}>
                    Jayalanka POS & Store Management Portal
                </p>

                {error && (
                    <div className="alert alert-error" style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                        <AlertCircle size={18} style={{ flexShrink: 0 }} />
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Username Input */}
                    <div className="form-group">
                        <label className="form-label">Username</label>
                        <div className="input-wrapper">
                            <User className="input-icon" size={18} />
                            <input
                                type="text"
                                className="input-field"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter username"
                                disabled={isSubmitting}
                                style={{
                                    backgroundColor: 'var(--surface)',
                                    borderColor: 'var(--surface-border)',
                                    color: 'var(--text-h)'
                                }}
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div className="form-group" style={{ marginBottom: '2rem' }}>
                        <label className="form-label">Password</label>
                        <div className="input-wrapper">
                            <Lock className="input-icon" size={18} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="input-field"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                disabled={isSubmitting}
                                style={{
                                    backgroundColor: 'var(--surface)',
                                    borderColor: 'var(--surface-border)',
                                    color: 'var(--text-h)'
                                }}
                            />
                            <button
                                type="button"
                                className="input-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmitting}
                        style={{
                            width: '100%',
                            padding: '0.85rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1rem',
                            borderRadius: '10px'
                        }}
                    >
                        {isSubmitting ? (
                            <span className="spinner"></span>
                        ) : (
                            <>
                                <LogIn size={18} />
                                <span>Sign In</span>
                            </>
                        )}
                    </button>
                </form>

                {/* Learning Helpers */}
                <div style={{
                    marginTop: '2rem',
                    paddingTop: '1.5rem',
                    borderTop: '1px solid var(--surface-border)'
                }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '0.75rem', fontWeight: 600, letterSpacing: '0.5px' }}>
                        QUICK LOGIN PRESETS (TESTING)
                    </p>
                    <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => handleQuickLogin('admin')}
                            style={{
                                flex: 1,
                                fontSize: '0.8rem',
                                padding: '0.5rem 0.75rem',
                                color: 'var(--text-h)',
                                borderColor: 'var(--surface-border)',
                                backgroundColor: 'var(--surface)'
                            }}
                        >
                            Admin Role
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => handleQuickLogin('user')}
                            style={{
                                flex: 1,
                                fontSize: '0.8rem',
                                padding: '0.5rem 0.75rem',
                                color: 'var(--text-h)',
                                borderColor: 'var(--surface-border)',
                                backgroundColor: 'var(--surface)'
                            }}
                        >
                            Cashier Role
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
