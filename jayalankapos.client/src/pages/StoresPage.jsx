import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, HardDrive, Thermometer, UserCheck, AlertTriangle } from 'lucide-react';

const STORES = [
    { id: 1, name: 'Colombo Main Depot', location: 'Colombo 10', manager: 'Saman Perera', status: 'Active', capacity: '90%' },
    { id: 2, name: 'Kandy Grinding Plant', location: 'Katugastota', manager: 'Ruwan Bandara', status: 'Active', capacity: '65%' },
    { id: 3, name: 'Galle Retail Outlet', location: 'Karapitiya', manager: 'Nimal Silva', status: 'Maintenance', capacity: '40%' }
];

const MACHINERY = [
    { id: 1, name: 'Heavy Duty Grinding Mill A', type: 'Flour/Spices', status: 'Operational', temp: '42°C', rpm: '2800' },
    { id: 2, name: 'Micro Pulverizer B', type: 'Fine Powdering', status: 'Operational', temp: '48°C', rpm: '3200' },
    { id: 3, name: 'Grain De-husker Unit C', type: 'De-husking', status: 'Offline', temp: '25°C', rpm: '0' }
];

const INVENTORY = [
    { item: 'Raw Paddy / Rice', stock: '2,400 kg', threshold: '500 kg', status: 'Optimal' },
    { item: 'Dried Red Chili', stock: '850 kg', threshold: '200 kg', status: 'Optimal' },
    { item: 'Turmeric Roots', stock: '120 kg', threshold: '150 kg', status: 'Low Stock' },
    { item: 'Black Pepper Grains', stock: '310 kg', threshold: '100 kg', status: 'Optimal' }
];

const StoresPage = () => {
    const { user } = useAuth();

    return (
        <main className="main-content animate-fade-in">
            {/* Admin Header */}
            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem', 
                padding: '1.25rem',
                backgroundColor: 'rgba(var(--accent-rgb), 0.08)',
                border: '1px solid rgba(var(--accent-rgb), 0.2)',
                borderRadius: '12px',
                marginBottom: '2rem'
            }}>
                <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '10px',
                    backgroundColor: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary-dark)'
                }}>
                    <Shield size={24} />
                </div>
                <div style={{ textAlign: 'left' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-h)', margin: 0 }}>
                        Administration & Stores Console
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>
                        Role-authorized control panel. Logged in as: <strong>{user?.fullName}</strong> (Admin).
                    </p>
                </div>
            </div>

            {/* Split layout */}
            <div className="grid grid-2" style={{ alignItems: 'start' }}>
                
                {/* Left Panel: Store Locations & Machine Telemetry */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    
                    {/* Store Outlets */}
                    <div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', textAlign: 'left' }}>
                            Store Locations & Outlets
                        </h3>
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Name / Location</th>
                                        <th>Manager</th>
                                        <th>Capacity</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {STORES.map(store => (
                                        <tr key={store.id}>
                                            <td>
                                                <strong style={{ color: 'var(--text-h)', display: 'block' }}>{store.name}</strong>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{store.location}</span>
                                            </td>
                                            <td style={{ fontSize: '0.9rem' }}>{store.manager}</td>
                                            <td style={{ fontSize: '0.9rem' }}>{store.capacity}</td>
                                            <td>
                                                <span className="badge" style={{
                                                    backgroundColor: store.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                                    color: store.status === 'Active' ? 'var(--success)' : 'var(--warning)',
                                                    border: store.status === 'Active' ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(245, 158, 11, 0.2)'
                                                }}>
                                                    {store.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Machine Telemetry */}
                    <div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', textAlign: 'left' }}>
                            Grinding Machinery Telemetry
                        </h3>
                        <div className="grid grid-3">
                            {MACHINERY.map(machine => (
                                <div key={machine.id} className="card" style={{ padding: '1rem', border: '1px solid var(--surface-border)', textAlign: 'left' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>{machine.type}</span>
                                    <h4 style={{ fontSize: '0.95rem', margin: '0.25rem 0 0.75rem', fontWeight: 700, color: 'var(--text-h)' }}>{machine.name}</h4>
                                    
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.8rem', borderTop: '1px solid var(--surface-border)', paddingTop: '0.75rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: 'var(--text-muted)' }}>Status:</span>
                                            <span style={{ 
                                                fontWeight: 600, 
                                                color: machine.status === 'Operational' ? 'var(--success)' : 'var(--error)' 
                                            }}>
                                                {machine.status}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: 'var(--text-muted)' }}>Speed:</span>
                                            <span style={{ fontWeight: 600 }}>{machine.rpm} RPM</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: 'var(--text-muted)' }}>Temp:</span>
                                            <span style={{ fontWeight: 600, color: machine.temp !== '25°C' ? 'var(--warning)' : 'inherit' }}>{machine.temp}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel: Grains & Spices Stock Levels */}
                <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', textAlign: 'left' }}>
                        Raw Grains & Spices Inventory
                    </h3>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Material / Commodity</th>
                                    <th>Current Stock</th>
                                    <th>Alert Limit</th>
                                    <th>Stock Level</th>
                                </tr>
                            </thead>
                            <tbody>
                                {INVENTORY.map((inv, index) => (
                                    <tr key={index}>
                                        <td><strong style={{ color: 'var(--text-h)' }}>{inv.item}</strong></td>
                                        <td style={{ fontSize: '0.95rem', fontWeight: 600 }}>{inv.stock}</td>
                                        <td style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{inv.threshold}</td>
                                        <td>
                                            <span className="badge" style={{
                                                backgroundColor: inv.status === 'Optimal' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                                color: inv.status === 'Optimal' ? 'var(--success)' : 'var(--error)',
                                                border: inv.status === 'Optimal' ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(239, 68, 68, 0.2)',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.25rem'
                                            }}>
                                                {inv.status !== 'Optimal' && <AlertTriangle size={12} />}
                                                <span>{inv.status}</span>
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Stock Import Card */}
                    <div className="card" style={{ 
                        marginTop: '2rem', 
                        padding: '1.25rem', 
                        backgroundColor: 'var(--surface)', 
                        border: '1px dotted var(--primary)', 
                        textAlign: 'left' 
                    }}>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-h)', marginBottom: '0.25rem' }}>
                            Add Commodity Stock
                        </h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                            Receive and weigh new raw milling grain shipments.
                        </p>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <select className="input-field" style={{ flex: 1, paddingLeft: '1rem', paddingVertical: '0.5rem' }}>
                                <option>Select Material...</option>
                                <option>Raw Paddy / Rice</option>
                                <option>Dried Red Chili</option>
                                <option>Turmeric Roots</option>
                            </select>
                            <input type="number" className="input-field" placeholder="Weight (kg)" style={{ width: '120px', paddingLeft: '1rem', paddingVertical: '0.5rem' }} />
                            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={() => alert("Shipment stock received!")}>
                                Add
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </main>
    );
};

export default StoresPage;
