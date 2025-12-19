"use client";
import { getRole } from "../../lib/auth";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Dashboard() {
    const [role, setRoleState] = useState<string | null>(null);

    useEffect(() => {
        setRoleState(getRole());
    }, []);

    if (!role) {
        return (
            <div className="page-container flex items-center justify-center" style={{ minHeight: '100vh' }}>
                <div className="spinner-lg"></div>
            </div>
        );
    }

    const roleConfig = {
        citizen: {
            title: "Citizen Dashboard",
            icon: "👤",
            color: "var(--color-primary)",
            links: [
                { href: "/register", title: "Register Document", icon: "📝", description: "Register new documents on blockchain" },
                { href: "/verify", title: "Verify Integrity", icon: "🔐", description: "Verify documents using ZKP" }
            ]
        },
        officer: {
            title: "Postal Officer Dashboard",
            icon: "📦",
            color: "var(--color-accent)",
            links: [
                { href: "/officer", title: "Manage Shipments", icon: "🚚", description: "Update delivery status" }
            ]
        },
        admin: {
            title: "Administrative Dashboard",
            icon: "⚖️",
            color: "var(--color-secondary)",
            links: [
                { href: "/admin", title: "System Overview", icon: "📊", description: "View system metrics and audit logs" },
                { href: "/verify", title: "Audit ZKP Proofs", icon: "🔍", description: "Verify proof integrity" }
            ]
        }
    };

    const config = roleConfig[role as keyof typeof roleConfig];

    return (
        <div className="page-container">
            <div className="container" style={{ maxWidth: '900px' }}>
                {/* Header */}
                <div className="text-center mb-xl animate-fadeIn">
                    <div style={{
                        fontSize: '4rem',
                        marginBottom: 'var(--spacing-md)',
                        filter: `drop-shadow(0 0 20px ${config.color})`
                    }}>
                        {config.icon}
                    </div>
                    <h2>{config.title}</h2>
                    <p style={{ color: 'var(--color-text-tertiary)' }}>
                        Welcome back! Select an action below to continue.
                    </p>
                </div>

                {/* Navigation Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'var(--spacing-lg)',
                    marginBottom: 'var(--spacing-2xl)'
                }}>
                    {config.links.map((link, index) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            style={{ textDecoration: 'none' }}
                        >
                            <div
                                className="card stagger-item"
                                style={{
                                    cursor: 'pointer',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}
                            >
                                <div style={{
                                    fontSize: '2.5rem',
                                    marginBottom: 'var(--spacing-md)',
                                    filter: 'drop-shadow(0 0 10px rgba(99, 102, 241, 0.3))'
                                }}>
                                    {link.icon}
                                </div>
                                <h3 style={{
                                    fontSize: '1.5rem',
                                    marginBottom: 'var(--spacing-sm)',
                                    color: 'var(--color-text-primary)'
                                }}>
                                    {link.title}
                                </h3>
                                <p style={{
                                    color: 'var(--color-text-tertiary)',
                                    fontSize: '0.875rem',
                                    flex: 1
                                }}>
                                    {link.description}
                                </p>
                                <div style={{
                                    marginTop: 'var(--spacing-md)',
                                    color: config.color,
                                    fontSize: '0.875rem',
                                    fontWeight: 600,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}>
                                    Open <span style={{ fontSize: '1.2rem' }}>→</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Logout Card */}
                <div className="animate-fadeIn" style={{ animationDelay: '0.6s', animationFillMode: 'backwards' }}>
                    <Link href="/" style={{ textDecoration: 'none' }}>
                        <div className="card" style={{
                            cursor: 'pointer',
                            textAlign: 'center',
                            background: 'var(--color-bg-glass)',
                            border: '1px solid var(--color-border-light)'
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 'var(--spacing-md)'
                            }}>
                                <span style={{ fontSize: '1.5rem' }}>🚪</span>
                                <span style={{ color: 'var(--color-text-secondary)' }}>
                                    Logout / Switch Role
                                </span>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
