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
        delivered: documents.filter(d => d.status === 4).length,
        active: documents.filter(d => d.status < 4).length
    };

    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <Link href="/dashboard">← Back to Dashboard</Link>
            <h2>Court / Administrative View</h2>
            <p>High-level document oversight and system audits.</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
                <div style={{ padding: "1rem", border: "1px solid #ccc", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
                    <h3>Global Metrics</h3>
                    <p>Total Registered Documents: <b>{stats.total}</b></p>
                    <p>Active Shipments: <b>{stats.active}</b></p>
                    <p>Completed Deliveries: <b>{stats.delivered}</b></p>
                    <p>System Status: <span style={{ color: "green", fontWeight: "bold" }}>● OPERATIONAL</span></p>
                </div>
                <div style={{ padding: "1rem", border: "1px solid #ccc", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
                    <h3>Security Audit</h3>
                    <p><b>ZKP Protocol:</b> Groth16</p>
                    <p><b>Verification Engine:</b> snarkjs v0.7.5</p>
                    <p><b>Contract:</b> DocumentRegistry v2.0</p>
                </div>
            </div>

            <div style={{ marginTop: "2rem" }}>
                <h3>Blockchain Audit Log</h3>
                {loading ? (
                    <p>Loading audit data...</p>
                ) : (
                    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
                        <thead>
                            <tr style={{ textAlign: "left", backgroundColor: "#333", color: "white" }}>
                                <th style={{ padding: "0.75rem", border: "1px solid #444" }}>Tracking ID</th>
                                <th style={{ padding: "0.75rem", border: "1px solid #444" }}>Hash</th>
                                <th style={{ padding: "0.75rem", border: "1px solid #444" }}>Current Status</th>
                                <th style={{ padding: "0.75rem", border: "1px solid #444" }}>Registration Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {documents.map(doc => (
                                <tr key={doc.tracking_id}>
                                    <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>{doc.tracking_id}</td>
                                    <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>
                                        <code style={{ fontSize: "0.8rem" }}>{doc.document_hash.substring(0, 16)}...</code>
                                    </td>
                                    <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>
                                        <b>{STATUS_MAP[doc.status]}</b>
                                    </td>
                                    <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>
                                        {new Date(doc.timestamp * 1000).toLocaleString()}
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
