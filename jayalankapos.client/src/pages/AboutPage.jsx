import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Award, Database, Cpu, Lock } from 'lucide-react';

const AboutPage = () => {
    const { user } = useAuth();

    return (
        <main className="main-content animate-fade-in" style={{ maxWidth: '850px' }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <h2 style={{ fontFamily: 'var(--heading)', fontWeight: 700, fontSize: '2rem', color: 'var(--text-h)', marginBottom: '0.5rem' }}>
                    About Jayalanka Grinding Mills
                </h2>
                <p style={{ color: 'var(--accent)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.9rem' }}>
                    Established 1985 • Quality Grinding Services & Spices
                </p>
            </div>

            {/* Split Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Introduction Card */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid var(--surface-border)' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '8px',
                            backgroundColor: 'rgba(var(--accent-rgb), 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--accent)',
                            flexShrink: 0
                        }}>
                            <Award size={20} />
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-h)', marginBottom: '0.25rem' }}>Our Heritage</h4>
                            <p style={{ fontSize: '0.95rem', color: 'var(--text)', lineHeight: 1.6 }}>
                                Jayalanka Grinding Mills has been serving households and businesses since 1985. We process raw spices (Chili, Turmeric, Pepper) and grains (Rice, Kurakkan/Finger Millet) into premium quality powder using heavy-duty milling equipment. Our legacy is built on high cleanliness, purity of spices, and exceptional customer service.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tech Stack Details */}
                <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem', textAlign: 'left' }}>
                        Software Engineering & Tech Stack
                    </h3>
                    <div className="grid grid-3">
                        {/* React Frontend */}
                        <div className="card" style={{ padding: '1.25rem', border: '1px solid var(--surface-border)', textAlign: 'left' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: 'rgba(var(--primary-rgb), 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', marginBottom: '1rem' }}>
                                <Cpu size={16} />
                            </div>
                            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-h)', marginBottom: '0.25rem' }}>React SPA</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                Built with React 19 and Vite. Utilizes React Context for state management, React Router for views, and custom CSS variables for custom styling.
                            </p>
                        </div>

                        {/* ASP.NET Core API */}
                        <div className="card" style={{ padding: '1.25rem', border: '1px solid var(--surface-border)', textAlign: 'left' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)', marginBottom: '1rem' }}>
                                <Cpu size={16} />
                            </div>
                            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-h)', marginBottom: '0.25rem' }}>ASP.NET Core 9 API</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                REST endpoints mapped using controllers, featuring built-in OpenApi documentation and SpaProxy.
                            </p>
                        </div>

                        {/* JWT & SQLite */}
                        <div className="card" style={{ padding: '1.25rem', border: '1px solid var(--surface-border)', textAlign: 'left' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning)', marginBottom: '1rem' }}>
                                <Database size={16} />
                            </div>
                            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-h)', marginBottom: '0.25rem' }}>JWT & EF SQLite</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                Persists data using Entity Framework Core in a SQLite file. Issues secure, role-signed JSON Web Tokens (JWT) for authentication.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Session Security check */}
                <div className="card" style={{ 
                    border: '1px solid var(--surface-border)', 
                    backgroundColor: 'rgba(16, 185, 129, 0.04)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1rem',
                    padding: '1.25rem',
                    textAlign: 'left'
                }}>
                    <div style={{ color: 'var(--success)' }}><Lock size={22} /></div>
                    <div>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-h)', marginBottom: '0.15rem' }}>
                            Session Security
                        </h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            Your session is secure. The API endpoints check for the presence of the signed JWT Bearer Token on every request. You are currently logged in as: <strong>{user?.fullName} ({user?.role})</strong>.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default AboutPage;
