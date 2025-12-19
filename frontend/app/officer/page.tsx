"use client";
import { useState, useEffect } from "react";
import { listDocuments, updateDocumentStatus } from "../../lib/api";
import Link from "next/link";

const STATUS_MAP: Record<number, string> = {
    0: "CREATED",
    1: "ACCEPTED",
    2: "IN_TRANSIT",
    3: "DELIVERED"
};

const STATUS_COLORS: Record<number, string> = {
    0: "var(--color-warning)",
    1: "var(--color-info)",
    2: "var(--color-accent)",
    3: "var(--color-success)"
};

export default function OfficerPanel() {
    const [documents, setDocuments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchDocuments = async () => {
        setLoading(true);
        try {
            const data = await listDocuments();
            const activeDocs = data.filter((doc: any) => doc.status < 3);
            setDocuments(activeDocs);
        } catch (err) {
            console.error("Failed to fetch documents", err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (trackingId: string, newStatus: number) => {
        setActionLoading(trackingId);
        try {
            await updateDocumentStatus(trackingId, newStatus);
            await fetchDocuments();
        } catch (err) {
            alert("Status update failed. Check console.");
            console.error(err);
        } finally {
            setActionLoading(null);
        }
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
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--spacing-xl)'
                }} className="animate-fadeIn">
                    <div>
                        <div style={{
                            fontSize: '2.5rem',
                            marginBottom: 'var(--spacing-sm)',
                            filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.5))'
                        }}>
                            📦
                        </div>
                        <h2 style={{ marginBottom: '0.5rem' }}>Postal Officer Panel</h2>
                        <p style={{ color: 'var(--color-text-tertiary)', margin: 0 }}>
                            Manage physical parcel lifecycle for blockchain-tracked documents
                        </p>
                    </div>
                    <button onClick={fetchDocuments} className="btn-secondary">
                        🔄 Refresh
                    </button>
                </div>

                {/* Active Shipments */}
                <div className="card animate-slideUp">
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>
                        Active Shipments
                        <span className="badge-info" style={{ marginLeft: 'var(--spacing-md)' }}>
                            {documents.length}
                        </span>
                    </h3>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: 'var(--spacing-2xl)' }}>
                            <div className="spinner-lg" style={{ margin: '0 auto' }}></div>
                            <p style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-text-tertiary)' }}>
                                Loading documents from blockchain...
                            </p>
                        </div>
                    ) : documents.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: 'var(--spacing-2xl)' }}>
                            <div style={{ fontSize: '4rem', marginBottom: 'var(--spacing-md)' }}>📭</div>
                            <p style={{ color: 'var(--color-text-tertiary)' }}>
                                No active shipments to process.
                            </p>
                        </div>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Tracking ID</th>
                                        <th>Current Status</th>
                                        <th>Created At</th>
                                        <th>Actions</th>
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
                                                <span className="badge-primary" style={{
                                                    borderColor: STATUS_COLORS[doc.status],
                                                    color: STATUS_COLORS[doc.status]
                                                }}>
                                                    {STATUS_MAP[doc.status]}
                                                </span>
                                            </td>
                                            <td style={{ fontSize: '0.875rem' }}>
                                                {new Date(doc.timestamp * 1000).toLocaleString()}
                                            </td>
                                            <td>
                                                <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                                                    {doc.status === 0 && (
                                                        <button
                                                            onClick={() => handleUpdate(doc.tracking_id, 1)}
                                                            disabled={actionLoading === doc.tracking_id}
                                                            className="btn-success btn-sm"
                                                        >
                                                            {actionLoading === doc.tracking_id ? "..." : "✓ Accept"}
                                                        </button>
                                                    )}
                                                    {doc.status === 1 && (
                                                        <button
                                                            onClick={() => handleUpdate(doc.tracking_id, 2)}
                                                            disabled={actionLoading === doc.tracking_id}
                                                            className="btn-info btn-sm"
                                                        >
                                                            {actionLoading === doc.tracking_id ? "..." : "🚚 In Transit"}
                                                        </button>
                                                    )}
                                                    {doc.status === 2 && (
                                                        <button
                                                            onClick={() => handleUpdate(doc.tracking_id, 3)}
                                                            disabled={actionLoading === doc.tracking_id}
                                                            className="btn-success btn-sm"
                                                        >
                                                            {actionLoading === doc.tracking_id ? "..." : "📬 Delivered"}
                                                        </button>
                                                    )}
                                                </div>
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
