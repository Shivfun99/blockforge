"use client";
import Link from "next/link";

export default function Documentation() {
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
                        📚 Documentation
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

                <div style={{
                    display: 'grid',
                    gap: '1.5rem',
                    marginTop: '2rem'
                }}>
                    {/* User Guide */}
                    <div style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>📖 User Guide v2.1</h2>
                        <p style={{ color: '#666', marginBottom: '1rem' }}>
                            Complete guide for using the BlockForge system, including document registration, verification, and tracking.
                        </p>
                        <button style={{
                            padding: '0.75rem 1.5rem',
                            background: 'var(--color-primary)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}>
                            Download PDF
                        </button>
                    </div>

                    {/* API Documentation */}
                    <div style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>🔌 API Documentation</h2>
                        <p style={{ color: '#666', marginBottom: '1.5rem' }}>
                            RESTful API endpoints for integrating BlockForge with your applications.
                        </p>
                        <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>
                            <code style={{ fontSize: '0.9rem' }}>
                                POST /api/register - Register a document<br />
                                GET /api/documents - List all documents<br />
                                POST /api/verify - Verify document integrity<br />
                                PUT /api/status - Update document status
                            </code>
                        </div>
                        <button style={{
                            padding: '0.75rem 1.5rem',
                            background: 'var(--color-primary)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}>
                            View Full API Docs
                        </button>
                    </div>

                    {/* Blockchain Integration */}
                    <div style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>⛓️ Blockchain Integration Guide</h2>
                        <p style={{ color: '#666', marginBottom: '1rem' }}>
                            Technical documentation for blockchain architecture, smart contracts, and ZKP implementation.
                        </p>
                        <ul style={{ color: '#666', lineHeight: 1.8 }}>
                            <li>Smart Contract Architecture</li>
                            <li>Zero-Knowledge Proof Implementation (Groth16)</li>
                            <li>Hardhat Development Environment</li>
                            <li>Web3 Integration</li>
                        </ul>
                        <button style={{
                            padding: '0.75rem 1.5rem',
                            background: 'var(--color-primary)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            marginTop: '1rem'
                        }}>
                            Download Technical Guide
                        </button>
                    </div>

                    {/* Video Tutorials */}
                    <div style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>🎥 Video Tutorials</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                            <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '4px', textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>▶️</div>
                                <strong style={{ fontSize: '0.9rem' }}>Getting Started</strong>
                                <p style={{ fontSize: '0.8rem', color: '#666', margin: '0.25rem 0 0' }}>5:30 mins</p>
                            </div>
                            <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '4px', textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>▶️</div>
                                <strong style={{ fontSize: '0.9rem' }}>Document Registration</strong>
                                <p style={{ fontSize: '0.8rem', color: '#666', margin: '0.25rem 0 0' }}>8:15 mins</p>
                            </div>
                            <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '4px', textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>▶️</div>
                                <strong style={{ fontSize: '0.9rem' }}>ZKP Verification</strong>
                                <p style={{ fontSize: '0.8rem', color: '#666', margin: '0.25rem 0 0' }}>12:45 mins</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
