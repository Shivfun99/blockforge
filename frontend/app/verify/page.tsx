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
        <div className="page-container">
            <div className="container" style={{ maxWidth: '700px' }}>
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
                        filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.5))'
                    }}>
                        🔐
                    </div>
                    <h2>Verify Document Integrity (ZKP)</h2>
                    <p style={{ color: 'var(--color-text-tertiary)' }}>
                        Proves hash equality without revealing original content.
                    </p>
                </div>

                {/* Form Card */}
                <div className="card animate-slideUp">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                        {/* Tracking ID Input */}
                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: 'var(--spacing-sm)',
                                color: 'var(--color-text-secondary)',
                                fontSize: '0.875rem',
                                fontWeight: 600
                            }}>
                                Tracking ID
                            </label>
                            <input
                                placeholder="e.g., RP-2"
                                value={trackingId}
                                onChange={e => setTrackingId(e.target.value)}
                            />
                        </div>

                        {/* Hash Input */}
                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: 'var(--spacing-sm)',
                                color: 'var(--color-text-secondary)',
                                fontSize: '0.875rem',
                                fontWeight: 600
                            }}>
                                Document Hash
                            </label>
                            <input
                                placeholder="Enter the document hash to verify"
                                value={hash}
                                onChange={e => setHash(e.target.value)}
                            />
                        </div>

                        {/* Info Box */}
                        <div className="alert-info">
                            <strong>🔬 Zero-Knowledge Proof</strong>
                            <p style={{ margin: '0.5rem 0 0', fontSize: '0.875rem' }}>
                                This uses Groth16 ZKP to verify hash equality without revealing the original document content.
                            </p>
                        </div>

                        {/* Verify Button */}
                        <button
                            onClick={handleVerify}
                            disabled={loading || !trackingId || !hash}
                            className="btn-primary btn-lg"
                            style={{ width: '100%' }}
                        >
                            {loading ? (
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    <div className="spinner-sm"></div>
                                    Generating Proof...
                                </span>
                            ) : (
                                "🔍 Verify Proof"
                            )}
                        </button>
                    </div>
                </div>

                {/* Result Display */}
                {result && (
                    <div className="animate-slideUp" style={{ marginTop: 'var(--spacing-xl)' }}>
                        {result.error ? (
                            <div className="alert-error">
                                <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>⚠️ Verification Failed</h3>
                                <p style={{ margin: 0 }}>{result.error}</p>
                            </div>
                        ) : (
                            <div className={result.proof_valid ? "alert-success" : "alert-error"}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--spacing-md)',
                                    marginBottom: 'var(--spacing-md)'
                                }}>
                                    <div style={{
                                        fontSize: '3rem',
                                        filter: result.proof_valid
                                            ? 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.5))'
                                            : 'drop-shadow(0 0 10px rgba(239, 68, 68, 0.5))'
                                    }}>
                                        {result.proof_valid ? "✅" : "❌"}
                                    </div>
                                    <div>
                                        <h3 style={{ marginBottom: '0.25rem' }}>
                                            Proof Result: {result.proof_valid ? "VALID" : "INVALID"}
                                        </h3>
                                        <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.8 }}>
                                            Type: {result.proof_type}
                                        </p>
                                    </div>
                                </div>

                                <div style={{
                                    background: 'var(--color-bg-secondary)',
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    marginTop: 'var(--spacing-md)'
                                }}>
                                    <p style={{ marginBottom: 'var(--spacing-sm)', fontSize: '0.875rem' }}>
                                        <strong>Tracking ID:</strong> {result.tracking_id}
                                    </p>
                                    {result.proof_valid ? (
                                        <p style={{ margin: 0, fontSize: '0.875rem' }}>
                                            ✓ The provided hash matches the blockchain record without revealing the original content.
                                        </p>
                                    ) : (
                                        <p style={{ margin: 0, fontSize: '0.875rem' }}>
                                            ✗ The provided hash does not match the blockchain record.
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
