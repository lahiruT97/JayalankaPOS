import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, Minus, Trash2, CheckCircle2, DollarSign } from 'lucide-react';

const PRODUCTS = [
    { id: 1, name: 'Chili Powder (Premium)', price: 950.00, unit: 'kg', category: 'Spices' },
    { id: 2, name: 'Rice Flour (Raw)', price: 280.00, unit: 'kg', category: 'Flour' },
    { id: 3, name: 'Turmeric Powder', price: 1200.00, unit: 'kg', category: 'Spices' },
    { id: 4, name: 'Pepper Powder (Black)', price: 1450.00, unit: 'kg', category: 'Spices' },
    { id: 5, name: 'Kurakkan Flour (Finger Millet)', price: 420.00, unit: 'kg', category: 'Flour' },
    { id: 6, name: 'Custom Grinding Service', price: 80.00, unit: 'kg', category: 'Services' },
];

const PosPage = () => {
    const { user } = useAuth();
    const [cart, setCart] = useState([]);
    const [amountPaid, setAmountPaid] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleAddToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => 
                    item.id === product.id 
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setSuccessMessage('');
    };

    const handleUpdateQuantity = (productId, amount) => {
        setCart(prev => prev.map(item => {
            if (item.id === productId) {
                const newQty = item.quantity + amount;
                return newQty > 0 ? { ...item, quantity: newQty } : null;
            }
            return item;
        }).filter(Boolean));
    };

    const handleRemoveFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const calculateSubtotal = () => {
        return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    };

    const subtotal = calculateSubtotal();
    const tax = subtotal * 0.08; // 8% local sales tax
    const total = subtotal + tax;
    const change = amountPaid && parseFloat(amountPaid) >= total ? parseFloat(amountPaid) - total : 0;

    const handleCheckout = (e) => {
        e.preventDefault();
        if (cart.length === 0) return;
        
        setSuccessMessage(`Transaction Completed successfully! Receipt generated. Total: LKR ${total.toFixed(2)}`);
        setCart([]);
        setAmountPaid('');
    };

    return (
        <main className="main-content animate-fade-in">
            {/* Header / Intro */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h2 style={{ fontFamily: 'var(--heading)', fontWeight: 700, color: 'var(--text-h)' }}>
                        Point of Sale (POS)
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Logged in as <strong style={{ color: 'var(--primary)' }}>{user?.fullName}</strong> ({user?.role})
                    </p>
                </div>
                {successMessage && (
                    <div className="alert alert-success animate-slide-up" style={{ margin: 0, padding: '0.5rem 1rem' }}>
                        <CheckCircle2 size={18} />
                        <span style={{ fontWeight: 500 }}>{successMessage}</span>
                    </div>
                )}
            </div>

            {/* Split Grid */}
            <div className="grid grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
                
                {/* Left Side: Product Catalog (2/3 columns space on wide screens) */}
                <div style={{ gridColumn: 'span 2' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Grinding Mill Products</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>LKR Prices</span>
                    </div>

                    <div className="grid grid-2">
                        {PRODUCTS.map(product => (
                            <div key={product.id} className="card" style={{ 
                                display: 'flex', 
                                flexDirection: 'column', 
                                justifyContent: 'space-between',
                                gap: '1rem',
                                padding: '1.25rem',
                                border: '1px solid var(--surface-border)'
                            }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <span style={{ 
                                            fontSize: '0.75rem', 
                                            padding: '0.15rem 0.5rem', 
                                            backgroundColor: 'var(--bg)', 
                                            borderRadius: '6px',
                                            fontWeight: 600,
                                            color: 'var(--text-muted)'
                                        }}>
                                            {product.category}
                                        </span>
                                    </div>
                                    <h4 style={{ fontSize: '1rem', marginTop: '0.5rem', color: 'var(--text-h)', fontWeight: 600 }}>
                                        {product.name}
                                    </h4>
                                    <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.15rem', marginTop: '0.25rem' }}>
                                        Rs. {product.price.toFixed(2)} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 400 }}>/ {product.unit}</span>
                                    </p>
                                </div>
                                <button 
                                    onClick={() => handleAddToCart(product)}
                                    className="btn btn-primary"
                                    style={{ padding: '0.5rem', fontSize: '0.85rem' }}
                                >
                                    <Plus size={16} />
                                    <span>Add to Cart</span>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side: Cart Summary */}
                <div className="card" style={{ 
                    position: 'sticky', 
                    top: '90px', 
                    alignSelf: 'start', 
                    padding: '1.5rem',
                    border: '1px solid var(--surface-border)',
                    boxShadow: 'var(--shadow-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    maxHeight: 'calc(100vh - 120px)'
                }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.25rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '0.75rem' }}>
                        Current Cart
                    </h3>

                    {/* Cart Items */}
                    <div style={{ 
                        flex: 1, 
                        overflowY: 'auto', 
                        marginBottom: '1.25rem', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        gap: '0.75rem',
                        paddingRight: '0.25rem',
                        minHeight: '180px'
                    }}>
                        {cart.length === 0 ? (
                            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>
                                Cart is empty. Click products on the left to add items.
                            </div>
                        ) : (
                            cart.map(item => (
                                <div key={item.id} style={{ 
                                    display: 'flex', 
                                    justifyContent: 'space-between', 
                                    alignItems: 'center',
                                    padding: '0.5rem 0',
                                    borderBottom: '1px solid rgba(0,0,0,0.04)'
                                }}>
                                    <div style={{ width: '55%', textAlign: 'left' }}>
                                        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-h)', display: 'block' }}>
                                            {item.name}
                                        </span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                            Rs. {item.price.toFixed(2)}
                                        </span>
                                    </div>
                                    
                                    {/* Qty adjustments */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <button 
                                            onClick={() => handleUpdateQuantity(item.id, -1)}
                                            style={{ border: '1px solid var(--surface-border)', background: 'var(--bg)', borderRadius: '4px', padding: '0.15rem', cursor: 'pointer' }}
                                        >
                                            <Minus size={12} />
                                        </button>
                                        <span style={{ fontSize: '0.9rem', fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>
                                            {item.quantity}
                                        </span>
                                        <button 
                                            onClick={() => handleUpdateQuantity(item.id, 1)}
                                            style={{ border: '1px solid var(--surface-border)', background: 'var(--bg)', borderRadius: '4px', padding: '0.15rem', cursor: 'pointer' }}
                                        >
                                            <Plus size={12} />
                                        </button>
                                        <button 
                                            onClick={() => handleRemoveFromCart(item.id)}
                                            style={{ color: 'var(--error)', border: 'none', background: 'none', marginLeft: '0.5rem', cursor: 'pointer' }}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Summary Totals */}
                    <div style={{ 
                        borderTop: '1px solid var(--surface-border)', 
                        paddingTop: '1rem',
                        marginBottom: '1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                            <span style={{ fontWeight: 600 }}>Rs. {subtotal.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Taxes (8%)</span>
                            <span style={{ fontWeight: 600 }}>Rs. {tax.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-h)', borderTop: '1px dashed var(--surface-border)', paddingTop: '0.5rem', marginTop: '0.25rem' }}>
                            <span>Total</span>
                            <span style={{ color: 'var(--primary)' }}>Rs. {total.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* Cash Payment Drawer */}
                    {cart.length > 0 && (
                        <form onSubmit={handleCheckout} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div className="form-group" style={{ margin: 0 }}>
                                <label className="form-label">Cash Received (Rs.)</label>
                                <div className="input-wrapper">
                                    <DollarSign className="input-icon" size={16} />
                                    <input
                                        type="number"
                                        className="input-field"
                                        style={{ paddingLeft: '2.2rem', paddingVertical: '0.5rem' }}
                                        value={amountPaid}
                                        onChange={(e) => setAmountPaid(e.target.value)}
                                        placeholder="Enter cash amount"
                                        min={total}
                                        step="0.01"
                                        required
                                    />
                                </div>
                            </div>

                            {amountPaid && parseFloat(amountPaid) >= total && (
                                <div style={{ 
                                    padding: '0.75rem', 
                                    backgroundColor: 'rgba(16, 185, 129, 0.08)', 
                                    borderRadius: '8px', 
                                    border: '1px solid rgba(16, 185, 129, 0.2)',
                                    display: 'flex', 
                                    justifyContent: 'space-between',
                                    fontSize: '0.95rem'
                                }}>
                                    <span style={{ color: 'var(--success)', fontWeight: 600 }}>Change Return:</span>
                                    <span style={{ color: 'var(--success)', fontWeight: 700 }}>Rs. {change.toFixed(2)}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="btn btn-accent"
                                style={{ width: '100%', marginTop: '0.25rem', padding: '0.65rem' }}
                            >
                                Complete checkout
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </main>
    );
};

export default PosPage;
