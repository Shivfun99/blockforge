"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function SystemStatus() {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
            {/* Header */}
            <div style={{
                background: 'white',
                padding: '1.5rem 2rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                marginBottom: '2rem'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h1 style={{
                        fontSize: '1.75rem',
                        fontWeight: 700,
                        color: 'var(--color-primary)',
                        margin: 0
                    }}>
                        🟢 System Status
                    </h1>
                </div>
            </div>

            {/* Content */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                <Link href="/" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '2rem',
                    color: 'var(--color-primary)',
                    textDecoration: 'none',
                    fontWeight: 600
                }}>
                    ← Back to Home
                </Link>

                {/* Overall Status */}
                <div style={{
                    background: '#d4edda',
                    border: '1px solid #c3e6cb',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    marginTop: '2rem',
                    marginBottom: '2rem',
                    textAlign: 'center'
                }}>
                    <h2 style={{ color: '#155724', margin: 0, fontSize: '1.5rem' }}>
                        ✅ All Systems Operational
                    </h2>
                    <p style={{ color: '#155724', margin: '0.5rem 0 0', fontSize: '0.9rem' }}>
                        Last Updated: {currentTime.toLocaleString()}
                    </p>
                </div>

                {/* Service Status Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '1.5rem',
                    marginBottom: '2rem'
                }}>
                    {/* Blockchain Network */}
                    <div style={{
                        background: 'white',
                        padding: '1.5rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        borderLeft: '4px solid #5cb85c'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>⛓️ Blockchain Network</h3>
                            <span style={{
                                background: '#d4edda',
                                color: '#155724',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '12px',
                                fontSize: '0.75rem',
                                fontWeight: 600
                            }}>
                                ONLINE
                            </span>
                        </div>
                        <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                            Nodes: 56 | Block Height: 1,234,567<br />
                            Avg Block Time: 12.3s
                        </p>
                    </div>

                    {/* ZKP Service */}
                    <div style={{
                        background: 'white',
                        padding: '1.5rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        borderLeft: '4px solid #5cb85c'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>🔐 ZKP Service</h3>
                            <span style={{
                                background: '#d4edda',
                                color: '#155724',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '12px',
                                fontSize: '0.75rem',
                                fontWeight: 600
                            }}>
                                RUNNING
                            </span>
                        </div>
                        <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                            Protocol: Groth16<br />
                            Avg Proof Time: 2.1s
                        </p>
                    </div>

                    {/* Database */}
                    <div style={{
                        background: 'white',
                        padding: '1.5rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        borderLeft: '4px solid #5cb85c'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>💾 Database</h3>
                            <span style={{
                                background: '#d4edda',
                                color: '#155724',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '12px',
                                fontSize: '0.75rem',
                                fontWeight: 600
                            }}>
                                CONNECTED
                            </span>
                        </div>
                        <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                            Documents: 42,300<br />
                            Response Time: 45ms
                        </p>
                    </div>

                    {/* API Gateway */}
                    <div style={{
                        background: 'white',
                        padding: '1.5rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        borderLeft: '4px solid #5cb85c'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>🌐 API Gateway</h3>
                            <span style={{
                                background: '#d4edda',
                                color: '#155724',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '12px',
                                fontSize: '0.75rem',
                                fontWeight: 600
                            }}>
                                ACTIVE
                            </span>
                        </div>
                        <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                            Uptime: 99.98%<br />
                            Requests/min: 1,234
                        </p>
                    </div>
                </div>

                {/* Recent Activity */}
                <div style={{
                    background: 'white',
                    padding: '2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                    <h2 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem' }}>📊 Recent Activity</h2>
                    <div style={{ fontSize: '0.9rem' }}>
                        <div style={{ padding: '0.75rem', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between' }}>
                            <span>✅ Document RP-1234 registered</span>
                            <span style={{ color: '#999' }}>2 minutes ago</span>
                        </div>
                        <div style={{ padding: '0.75rem', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between' }}>
                            <span>🔐 ZKP verification completed for RP-1233</span>
                            <span style={{ color: '#999' }}>5 minutes ago</span>
                        </div>
                        <div style={{ padding: '0.75rem', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between' }}>
                            <span>📦 Status updated: RP-1232 → DELIVERED</span>
                            <span style={{ color: '#999' }}>8 minutes ago</span>
                        </div>
                        <div style={{ padding: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
                            <span>⛓️ New block mined: #1,234,567</span>
                            <span style={{ color: '#999' }}>12 minutes ago</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
