"use client";
import Link from "next/link";

export default function HelpDesk() {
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
                        📞 Help Desk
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
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    marginTop: '2rem'
                }}>
                    {/* Contact Information */}
                    <div style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem' }}>Contact Us</h2>
                        <div style={{ fontSize: '0.95rem', lineHeight: 1.8 }}>
                            <p><strong>📞 Helpline:</strong> 1800-123-4567</p>
                            <p><strong>📧 Email:</strong> support@blockforge.gov.in</p>
                            <p><strong>🕐 Hours:</strong> 9 AM - 6 PM (Mon-Fri)</p>
                            <p><strong>📍 Address:</strong> BlockForge HQ, New Delhi - 110001</p>
                        </div>
                    </div>

                    {/* FAQs */}
                    <div style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem' }}>Frequently Asked Questions</h2>
                        <div style={{ fontSize: '0.9rem' }}>
                            <div style={{ marginBottom: '1rem' }}>
                                <strong>Q: How do I register a document?</strong>
                                <p style={{ color: '#666', marginTop: '0.25rem' }}>Navigate to Citizen Portal and follow the registration process.</p>
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <strong>Q: What is ZKP verification?</strong>
                                <p style={{ color: '#666', marginTop: '0.25rem' }}>Zero-Knowledge Proof allows verification without revealing content.</p>
                            </div>
                            <div>
                                <strong>Q: How long does verification take?</strong>
                                <p style={{ color: '#666', marginTop: '0.25rem' }}>Typically 2-5 minutes for blockchain confirmation.</p>
                            </div>
                        </div>
                    </div>

                    {/* Support Tickets */}
                    <div style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem' }}>Submit a Ticket</h2>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <input
                                type="text"
                                placeholder="Your Name"
                                style={{
                                    padding: '0.75rem',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px'
                                }}
                            />
                            <input
                                type="email"
                                placeholder="Email Address"
                                style={{
                                    padding: '0.75rem',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px'
                                }}
                            />
                            <textarea
                                placeholder="Describe your issue..."
                                rows={4}
                                style={{
                                    padding: '0.75rem',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    resize: 'vertical'
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => alert('Support ticket submitted successfully!')}
                                style={{
                                    padding: '0.875rem',
                                    background: 'var(--color-primary)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    fontWeight: 600,
                                    cursor: 'pointer'
                                }}
                            >
                                Submit Ticket
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
