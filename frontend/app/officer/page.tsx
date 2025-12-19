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
            // Filter out DELIVERED documents to show only active ones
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
            await fetchDocuments(); // Refresh list
        } catch (err) {
            alert("Status update failed. Check console.");
            console.error(err);
        } finally {
            setActionLoading(null);
        }
    };

    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <Link href="/dashboard">← Back to Dashboard</Link>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2>Postal Officer Panel</h2>
                <button onClick={fetchDocuments} style={{ padding: "0.5rem" }}>Refresh</button>
            </div>

            <p>Manage physical parcel lifecycle for blockchain-tracked documents.</p>

            <div style={{ marginTop: "2rem" }}>
                <h3>Active Shipments</h3>
                {loading ? (
                    <p>Loading documents from blockchain...</p>
                ) : documents.length === 0 ? (
                    <p>No active shipments to process.</p>
                ) : (
                    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
                        <thead>
                            <tr style={{ textAlign: "left", backgroundColor: "#f0f0f0" }}>
                                <th style={{ padding: "0.75rem", border: "1px solid #ddd" }}>Tracking ID</th>
                                <th style={{ padding: "0.75rem", border: "1px solid #ddd" }}>Current Status</th>
                                <th style={{ padding: "0.75rem", border: "1px solid #ddd" }}>Created At</th>
                                <th style={{ padding: "0.75rem", border: "1px solid #ddd" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {documents.map(doc => (
                                <tr key={doc.tracking_id}>
                                    <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>{doc.tracking_id}</td>
                                    <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>
                                        <span style={{
                                            padding: "2px 8px",
                                            borderRadius: "12px",
                                            fontSize: "0.85rem",
                                            backgroundColor: doc.status === 0 ? "#fff3cd" : "#d1ecf1",
                                            color: doc.status === 0 ? "#856404" : "#0c5460"
                                        }}>
                                            {STATUS_MAP[doc.status]}
                                        </span>
                                    </td>
                                    <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>
                                        {new Date(doc.timestamp * 1000).toLocaleString()}
                                    </td>
                                    <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>
                                        <div style={{ display: "flex", gap: "0.5rem" }}>
                                            {doc.status === 0 && (
                                                <button
                                                    onClick={() => handleUpdate(doc.tracking_id, 1)}
                                                    disabled={actionLoading === doc.tracking_id}
                                                    style={{ cursor: "pointer", backgroundColor: "#28a745", color: "white", border: "none", padding: "5px 10px" }}
                                                >
                                                    Accept Parcel
                                                </button>
                                            )}
                                            {doc.status === 1 && (
                                                <button
                                                    onClick={() => handleUpdate(doc.tracking_id, 2)}
                                                    disabled={actionLoading === doc.tracking_id}
                                                    style={{ cursor: "pointer", backgroundColor: "#007bff", color: "white", border: "none", padding: "5px 10px" }}
                                                >
                                                    Mark In Transit
                                                </button>
                                            )}
                                            {doc.status === 2 && (
                                                <button
                                                    onClick={() => handleUpdate(doc.tracking_id, 3)}
                                                    disabled={actionLoading === doc.tracking_id}
                                                    style={{ cursor: "pointer", backgroundColor: "#6c757d", color: "white", border: "none", padding: "5px 10px" }}
                                                >
                                                    Mark Delivered
                                                </button>
                                            )}
                                            {actionLoading === doc.tracking_id && <span>Processing...</span>}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
