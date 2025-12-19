"use client";
import { setRole } from "../lib/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
    const router = useRouter();
    const [showHelpDesk, setShowHelpDesk] = useState(false);

    function select(role: string) {
        setRole(role);
        router.push("/dashboard");
    }

    return (
        <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
            {/* Top Header */}
            <div style={{
                background: 'white',
                padding: '1.5rem 2rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                {/* Left: Logo and Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                        fontSize: '3rem',
                        lineHeight: 1
                    }}>
                        🐜
                    </div>
                    <div>
                        <h1 style={{
                            fontSize: '1.75rem',
                            fontWeight: 700,
                            color: 'var(--color-primary)',
                            margin: 0,
                            marginBottom: '0.25rem',
                            background: 'none',
                            WebkitTextFillColor: 'var(--color-primary)'
                        }}>
                            BLOCKFORGE
                        </h1>
                        <p style={{
                            fontSize: '0.875rem',
                            color: '#666',
                            margin: 0
                        }}>
                            Secure • Tamper-Proof • Document Delivery
                        </p>
                    </div>
                </div>

                {/* Right: Government Emblem */}
                <div style={{ textAlign: 'right' }}>
                    <div style={{
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: 'var(--color-primary)',
                        marginBottom: '0.25rem'
                    }}>
                        BlockForge
                    </div>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        color: 'white',
                        fontWeight: 'bold',
                        marginLeft: 'auto'
                    }}>
                        🐜
                    </div>
                </div>
            </div>

            {/* Blockchain Hero Banner */}
            <div style={{
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #2874b5 50%, var(--color-accent) 100%)',
                padding: '2rem 0',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Animated Background Pattern */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    opacity: 0.1,
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)',
                    animation: 'slide 20s linear infinite'
                }}></div>

                <div className="container" style={{ maxWidth: '1200px', position: 'relative', zIndex: 1 }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '2rem'
                    }}>
                        {/* Left: Tagline */}
                        <div style={{ flex: 1, minWidth: '300px' }}>
                            <h2 style={{
                                fontSize: '2rem',
                                fontWeight: 700,
                                color: 'white',
                                margin: 0,
                                marginBottom: '0.5rem',
                                textShadow: '0 2px 10px rgba(0,0,0,0.2)'
                            }}>
                                🔗 Blockchain-Powered Document Security
                            </h2>
                            <p style={{
                                fontSize: '1.1rem',
                                color: 'rgba(255,255,255,0.9)',
                                margin: 0,
                                fontWeight: 300
                            }}>
                                Immutable • Transparent • Zero-Knowledge Verified
                            </p>
                        </div>

                        {/* Right: Live Stats */}
                        <div style={{
                            display: 'flex',
                            gap: '2rem',
                            flexWrap: 'wrap'
                        }}>
                            <div style={{
                                textAlign: 'center',
                                padding: '1rem 1.5rem',
                                background: 'rgba(255,255,255,0.15)',
                                borderRadius: '8px',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.2)'
                            }}>
                                <div style={{
                                    fontSize: '1.75rem',
                                    fontWeight: 700,
                                    color: 'white',
                                    marginBottom: '0.25rem'
                                }}>
                                    56
                                </div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: 'rgba(255,255,255,0.8)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    Active Nodes
                                </div>
                            </div>

                            <div style={{
                                textAlign: 'center',
                                padding: '1rem 1.5rem',
                                background: 'rgba(255,255,255,0.15)',
                                borderRadius: '8px',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.2)'
                            }}>
                                <div style={{
                                    fontSize: '1.75rem',
                                    fontWeight: 700,
                                    color: 'white',
                                    marginBottom: '0.25rem'
                                }}>
                                    42.3K
                                </div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: 'rgba(255,255,255,0.8)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    Documents
                                </div>
                            </div>

                            <div style={{
                                textAlign: 'center',
                                padding: '1rem 1.5rem',
                                background: 'rgba(255,255,255,0.15)',
                                borderRadius: '8px',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.2)'
                            }}>
                                <div style={{
                                    fontSize: '1.75rem',
                                    fontWeight: 700,
                                    color: 'white',
                                    marginBottom: '0.25rem'
                                }}>
                                    99.9%
                                </div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: 'rgba(255,255,255,0.8)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    Uptime
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>{/* Main Content Area */}
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: '250px 1fr',
                gap: '1.5rem',
                padding: '1.5rem',
                minHeight: 'calc(100vh - 200px)'
            }}>
                {/* Left Sidebar */}
                <div>
                    <div style={{
                        background: 'white',
                        borderRadius: '4px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            background: 'var(--color-primary)',
                            color: 'white',
                            padding: '1rem',
                            fontWeight: 600,
                            fontSize: '0.95rem'
                        }}>
                            User Portals
                        </div>
                        <div>
                            <div
                                onClick={() => select("citizen")}
                                style={{
                                    padding: '0.875rem 1rem',
                                    borderBottom: '1px solid #f0f0f0',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    color: '#333',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#f8f9fa';
                                    e.currentTarget.style.paddingLeft = '1.5rem';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'white';
                                    e.currentTarget.style.paddingLeft = '1rem';
                                }}
                            >
                                Citizen Portal
                            </div>
                            <div
                                onClick={() => select("officer")}
                                style={{
                                    padding: '0.875rem 1rem',
                                    borderBottom: '1px solid #f0f0f0',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    color: '#333',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#f8f9fa';
                                    e.currentTarget.style.paddingLeft = '1.5rem';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'white';
                                    e.currentTarget.style.paddingLeft = '1rem';
                                }}
                            >
                                Postal Officer Portal
                            </div>
                            <div
                                onClick={() => select("admin")}
                                style={{
                                    padding: '0.875rem 1rem',
                                    borderBottom: '1px solid #f0f0f0',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    color: '#333',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#f8f9fa';
                                    e.currentTarget.style.paddingLeft = '1.5rem';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'white';
                                    e.currentTarget.style.paddingLeft = '1rem';
                                }}
                            >
                                Court Verification
                            </div>
                            <div
                                onClick={() => setShowHelpDesk(true)}
                                style={{
                                    padding: '0.875rem 1rem',
                                    borderBottom: '1px solid #f0f0f0',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    color: '#333',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#f8f9fa';
                                    e.currentTarget.style.paddingLeft = '1.5rem';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'white';
                                    e.currentTarget.style.paddingLeft = '1rem';
                                }}
                            >
                                Help Desk
                            </div>
                            <div
                                onClick={() => router.push("/docs")}
                                style={{
                                    padding: '0.875rem 1rem',
                                    borderBottom: '1px solid #f0f0f0',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    color: '#333',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#f8f9fa';
                                    e.currentTarget.style.paddingLeft = '1.5rem';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'white';
                                    e.currentTarget.style.paddingLeft = '1rem';
                                }}
                            >
                                Documentation
                            </div>
                            <div
                                onClick={() => router.push("/status")}
                                style={{
                                    padding: '0.875rem 1rem',
                                    fontSize: '0.9rem',
                                    color: '#333',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#f8f9fa';
                                    e.currentTarget.style.paddingLeft = '1.5rem';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'white';
                                    e.currentTarget.style.paddingLeft = '1rem';
                                }}
                            >
                                System Status
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div>
                    <div style={{
                        background: 'var(--color-primary)',
                        color: 'white',
                        padding: '1.5rem 2rem',
                        borderRadius: '4px 4px 0 0',
                        fontSize: '1.25rem',
                        fontWeight: 600
                    }}>
                        <strong>Secure</strong> and Tamper-Proof Legal Document Delivery
                    </div>
                    <div style={{
                        background: 'white',
                        padding: '4rem 2rem',
                        borderRadius: '0 0 4px 4px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                        textAlign: 'center',
                        minHeight: '400px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <div>
                            <h2 style={{
                                fontSize: '1.75rem',
                                color: 'var(--color-primary)',
                                marginBottom: '1rem'
                            }}>
                                Welcome to BlockForge
                            </h2>
                            <p style={{
                                fontSize: '1.1rem',
                                color: '#666',
                                marginBottom: '2rem'
                            }}>
                                Blockchain-powered secure document tracking system
                            </p>
                            <p style={{
                                fontSize: '0.95rem',
                                color: '#999',
                                maxWidth: '600px',
                                margin: '0 auto'
                            }}>
                                Select a portal from the sidebar to access document registration, verification, and tracking services.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div style={{
                background: '#2c3e50',
                color: 'white',
                padding: '2rem',
                marginTop: '2rem'
            }}>
                <div style={{
                    maxWidth: '1400px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '2rem',
                    marginBottom: '1.5rem'
                }}>
                    <div>
                        <div style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                            🔗 Nodes: 56
                        </div>
                    </div>
                    <div>
                        <div style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                            📄 Docs: 42,300
                        </div>
                    </div>
                    <div>
                        <div style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                            📊 Audits: 182,100
                        </div>
                    </div>
                    <div>
                        <div style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                            ✅ Blockchain Verified
                        </div>
                    </div>
                </div>
                <div style={{
                    maxWidth: '1400px',
                    margin: '0 auto',
                    textAlign: 'center',
                    fontSize: '0.85rem',
                    color: '#bbb',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(255,255,255,0.1)'
                }}>
                    Blockchain-Powered | Secure Document Delivery
                </div>
            </div>

            {/* Help Desk Modal */}
            {showHelpDesk && (
                <div
                    onClick={() => setShowHelpDesk(false)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000
                    }}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            background: 'white',
                            borderRadius: '12px',
                            padding: '2.5rem',
                            maxWidth: '500px',
                            width: '90%',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                            position: 'relative'
                        }}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setShowHelpDesk(false)}
                            style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                background: 'none',
                                border: 'none',
                                fontSize: '1.5rem',
                                cursor: 'pointer',
                                color: '#999',
                                padding: '0.5rem',
                                lineHeight: 1
                            }}
                        >
                            ×
                        </button>

                        {/* Header */}
                        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📞</div>
                            <h2 style={{
                                fontSize: '1.75rem',
                                color: 'var(--color-primary)',
                                margin: 0,
                                marginBottom: '0.5rem'
                            }}>
                                Help Desk
                            </h2>
                            <p style={{ color: '#666', margin: 0, fontSize: '0.95rem' }}>
                                Need assistance? We're here to help!
                            </p>
                        </div>

                        {/* Contact Info */}
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.25rem'
                        }}>
                            <div style={{
                                padding: '1.25rem',
                                background: '#f8f9fa',
                                borderRadius: '8px',
                                borderLeft: '4px solid var(--color-primary)'
                            }}>
                                <div style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.25rem' }}>
                                    Email
                                </div>
                                <a href="mailto:support@blockforge.gov.in" style={{
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    color: 'var(--color-primary)',
                                    textDecoration: 'none'
                                }}>
                                    shivkumar@blockforge.gov.in
                                </a>
                            </div>

                            <div style={{
                                padding: '1.25rem',
                                background: '#f8f9fa',
                                borderRadius: '8px',
                                borderLeft: '4px solid var(--color-secondary)'
                            }}>
                                <div style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.25rem' }}>
                                    Phone
                                </div>
                                <a href="tel:18001234567" style={{
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    color: 'var(--color-primary)',
                                    textDecoration: 'none'
                                }}>
                                    7388345676
                                </a>
                            </div>

                            <div style={{
                                padding: '1.25rem',
                                background: '#f8f9fa',
                                borderRadius: '8px',
                                borderLeft: '4px solid var(--color-accent)'
                            }}>
                                <div style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.25rem' }}>
                                    Working Hours
                                </div>
                                <div style={{
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    color: '#333'
                                }}>
                                    9 AM - 6 PM (Mon-Fri)
                                </div>
                            </div>
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={() => setShowHelpDesk(false)}
                            style={{
                                width: '100%',
                                marginTop: '2rem',
                                padding: '0.875rem',
                                background: 'var(--color-primary)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                fontSize: '1rem',
                                fontWeight: 600,
                                cursor: 'pointer'
                            }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
