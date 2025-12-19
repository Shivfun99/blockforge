"use client";
import { useState, useEffect } from "react";
import { listDocuments } from "../../lib/api";
import Link from "next/link";

const STATUS_MAP: Record<number, string> = {
    0: "CREATED",
    1: "ACCEPTED",
    2: "IN_TRANSIT",
    3: "DELIVERED"
};

export default function Admin() {
    const [documents, setDocuments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchDocuments = async () => {
        setLoading(true);
        try {
            const data = await listDocuments();
            setDocuments(data);
        } catch (err) {
            console.error("Failed to fetch documents", err);
        } finally {
            setLoading(false);
        }
    };

    const stats = {
        total: documents.length,
        delivered: documents.filter(d => d.status === 3).length,
        active: documents.filter(d => d.status < 3).length
    };

    return (
        <div className="page-container">
            <div className="container" style={{ maxWidth: '1200px' }}>
                {/* Back Link */}
                <Link href="/dashboard" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: 'var(--spacing-lg)',
                    color: 'var(--color-accent)',
                    fontSize: '0.875rem',
                    fontWeight: 600
                }}>
                    <span style={{ fontSize: '1.2rem' }}>←</span> Back to Dashboard
                </Link>

                {/* Header */}
                <div className="text-center mb-xl animate-fadeIn">
                    <div style={{
                        fontSize: '3rem',
                        marginBottom: 'var(--spacing-md)',
                        filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.5))'
                    }}>
                        ⚖️
                    </div>
                    <h2>Court / Administrative View</h2>
                    <p style={{ color: 'var(--color-text-tertiary)' }}>
                        High-level document oversight and system audits
                    </p>
                </div>

                {/* Metrics Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: 'var(--spacing-lg)',
                    marginBottom: 'var(--spacing-2xl)'
                }}>
                    {/* Global Metrics Card */}
                    <div className="card stagger-item" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-md)' }}>📊</div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-md)' }}>
                            Global Metrics
                        </h3>
                        <div style={{ textAlign: 'left' }}>
                            <p style={{ marginBottom: 'var(--spacing-sm)' }}>
                                Total Documents: <strong style={{ color: 'var(--color-primary-light)' }}>{stats.total}</strong>
                            </p>
                            <p style={{ marginBottom: 'var(--spacing-sm)' }}>
                                Active Shipments: <strong style={{ color: 'var(--color-accent-light)' }}>{stats.active}</strong>
                            </p>
                            <p style={{ marginBottom: 'var(--spacing-sm)' }}>
                                Completed: <strong style={{ color: 'var(--color-success-light)' }}>{stats.delivered}</strong>
                            </p>
                            <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                System Status:
                                <span className="badge-success" style={{ fontSize: '0.75rem' }}>
                                    ● OPERATIONAL
                                </span>
                            </p>
                        </div>
                    </div>

                    {/* Security Audit Card */}
                    <div className="card stagger-item" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-md)' }}>🔒</div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-md)' }}>
                            Security Audit
                        </h3>
                        <div style={{ textAlign: 'left' }}>
                            <p style={{ marginBottom: 'var(--spacing-sm)' }}>
                                <strong>ZKP Protocol:</strong> Groth16
                            </p>
                            <p style={{ marginBottom: 'var(--spacing-sm)' }}>
                                <strong>Verification:</strong> snarkjs v0.7.5
                            </p>
                            <p style={{ margin: 0 }}>
                                <strong>Contract:</strong> DocumentRegistry v2.0
                            </p>
                        </div>
                    </div>
                </div>

                {/* Blockchain Audit Log */}
                <div className="card animate-slideUp">
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>
                        Blockchain Audit Log
                    </h3>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: 'var(--spacing-2xl)' }}>
                            <div className="spinner-lg" style={{ margin: '0 auto' }}></div>
                            <p style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-text-tertiary)' }}>
                                Loading audit data...
                            </p>
                        </div>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Tracking ID</th>
                                        <th>Document Hash</th>
                                        <th>Status</th>
                                        <th>Registration Time</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {documents.map(doc => (
                                        <tr key={doc.tracking_id}>
                                            <td>
                                                <strong style={{ color: 'var(--color-text-primary)' }}>
                                                    {doc.tracking_id}
                                                </strong>
                                            </td>
                                            <td>
                                                <code style={{
                                                    fontSize: '0.75rem',
                                                    padding: '0.25rem 0.5rem',
                                                    background: 'var(--color-bg-tertiary)',
                                                    borderRadius: 'var(--radius-sm)'
                                                }}>
                                                    {doc.document_hash.substring(0, 20)}...
                                                </code>
                                            </td>
                                            <td>
                                                <span className="badge-primary" style={{
                                                    borderColor: doc.status === 3 ? 'var(--color-success)' : 'var(--color-accent)',
                                                    color: doc.status === 3 ? 'var(--color-success-light)' : 'var(--color-accent-light)'
                                                }}>
                                                    {STATUS_MAP[doc.status]}
                                                </span>
                                            </td>
                                            <td style={{ fontSize: '0.875rem' }}>
                                                {new Date(doc.timestamp * 1000).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
