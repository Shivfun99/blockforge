"use client";
import { useState } from "react";
import { verifyIntegrity } from "../../lib/api";
import Link from "next/link";

export default function Verify() {
    const [trackingId, setTrackingId] = useState("");
    const [hash, setHash] = useState("");
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    async function handleVerify() {
        setLoading(true);
        try {
            const res = await verifyIntegrity(trackingId, hash);
            setResult(res);
        } catch (err) {
            console.error(err);
            setResult({ error: "Verification failed" });
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <Link href="/dashboard">← Back to Dashboard</Link>
            <h2>Verify Document Integrity (ZKP)</h2>
            <p>Proves hash equality without revealing original content.</p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "400px" }}>
                <input
                    placeholder="Tracking ID"
                    value={trackingId}
                    onChange={e => setTrackingId(e.target.value)}
                    style={{ padding: "0.5rem" }}
                />
                <input
                    placeholder="Document Hash to Verify"
                    value={hash}
                    onChange={e => setHash(e.target.value)}
                    style={{ padding: "0.5rem" }}
                />

                <button
                    onClick={handleVerify}
                    disabled={loading || !trackingId || !hash}
                    style={{ padding: "0.75rem", cursor: "pointer" }}
                >
                    {loading ? "Generating Proof..." : "Verify Proof"}
                </button>
            </div>

            {result && (
                <div style={{ marginTop: "2rem" }}>
                    <div style={{
                        padding: "1rem",
                        backgroundColor: result.proof_valid ? "#d4edda" : "#f8d7da",
                        border: `1px solid ${result.proof_valid ? "#c3e6cb" : "#f5c6cb"}`,
                        borderRadius: "5px"
                    }}>
                        <strong>Proof Result:</strong> {result.proof_valid ? "VALID ✅" : "INVALID ❌"}
                        <p style={{ margin: "0.5rem 0 0" }}>Type: {result.proof_type}</p>
                    </div>
                    <pre style={{ backgroundColor: "#eee", padding: "1rem", marginTop: "1rem", borderRadius: "5px" }}>
                        {JSON.stringify(result, null, 2)}
                    </pre>
                </div>
            )}
        </div>
    );
}
