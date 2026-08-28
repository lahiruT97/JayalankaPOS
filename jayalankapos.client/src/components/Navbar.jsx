import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, ShoppingCart, Store, Info, User, Sun, Moon } from 'lucide-react';

const Navbar = () => {
    const { user, logout, theme, toggleTheme } = useAuth();
    const navigate = useNavigate();

    if (!user) return null;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="nav-shadow" style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--surface-border)',
            padding: '0.75rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'var(--sans)',
            transition: 'var(--transition)'
        }}>
            {/* Brand Logo & Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <img 
                    src="/app_icon.png" 
                    alt="Jayalanka Logo" 
                    style={{ 
                        width: '42px', 
                        height: '42px', 
                        borderRadius: '10px',
                        boxShadow: 'var(--shadow-sm)'
                    }} 
                />
                <div style={{ textAlign: 'left' }}>
                    <span style={{ 
                        fontFamily: 'var(--heading)',
                        fontWeight: 700, 
                        fontSize: '1.25rem', 
                        color: 'var(--text-h)',
                        letterSpacing: '-0.3px',
                        display: 'block',
                        lineHeight: 1.1
                    }}>
                        Jayalanka
                    </span>
                    <span style={{ 
                        fontSize: '0.75rem', 
                        color: 'var(--accent)', 
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        Grinding Mills
                    </span>
                </div>
            </div>

            {/* Navigation links */}
            <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <NavLink 
                    to="/" 
                    style={({ isActive }) => ({
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        fontWeight: 500,
                        fontSize: '0.95rem',
                        color: isActive ? 'white' : 'var(--text)',
                        backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                        transition: 'var(--transition)'
                    })}
                >
                    <ShoppingCart size={18} />
                    <span>POS</span>
                </NavLink>

                {user.role === 'Admin' && (
                    <NavLink 
                        to="/stores" 
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            borderRadius: '8px',
                            fontWeight: 500,
                            fontSize: '0.95rem',
                            color: isActive ? 'white' : 'var(--text)',
                            backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                            transition: 'var(--transition)'
                        })}
                    >
                        <Store size={18} />
                        <span>Stores</span>
                    </NavLink>
                )}

                <NavLink 
                    to="/about" 
                    style={({ isActive }) => ({
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        fontWeight: 500,
                        fontSize: '0.95rem',
                        color: isActive ? 'white' : 'var(--text)',
                        backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                        transition: 'var(--transition)'
                    })}
                >
                    <Info size={18} />
                    <span>About</span>
                </NavLink>
            </nav>

            {/* User Profile Info, Theme Toggle, & Logout */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingRight: '1rem', borderRight: '1px solid var(--surface-border)' }}>
                    <div style={{ 
                        width: '36px', 
                        height: '36px', 
                        borderRadius: '50%', 
                        backgroundColor: 'rgba(var(--primary-rgb), 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--primary)'
                    }}>
                        <User size={18} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-h)', lineHeight: 1.2 }}>
                            {user.fullName || user.username}
                        </span>
                        <span style={{ marginTop: '0.15rem' }}>
                            {user.role === 'Admin' ? (
                                <span className="badge badge-admin" style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>Admin</span>
                            ) : (
                                <span className="badge badge-user" style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>Cashier</span>
                            )}
                        </span>
                    </div>
                </div>

                {/* Theme Toggle Button */}
                <button 
                    onClick={toggleTheme} 
                    className="theme-toggle-btn"
                    style={{ width: '36px', height: '36px' }}
                    title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                >
                    {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                </button>

                <button 
                    onClick={handleLogout}
                    className="btn btn-secondary" 
                    style={{ 
                        padding: '0.5rem', 
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--error)',
                        borderColor: 'transparent',
                        backgroundColor: 'transparent'
                    }}
                    title="Logout"
                >
                    <LogOut size={20} />
                </button>
            </div>
        </header>
    );
};

export default Navbar;
