"use client";
import { useState } from "react";
import { registerDocument } from "../../lib/api";
import Link from "next/link";

export default function Register() {
    const [trackingId, setTrackingId] = useState("");
    const [mode, setMode] = useState<"text" | "pdf">("text");
    const [content, setContent] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    async function handleRegister() {
        setLoading(true);
        setResult(null);
        try {
            const res = await registerDocument(
                trackingId,
                mode === "text" ? content : undefined,
                mode === "pdf" ? file || undefined : undefined
            );
            setResult(res);
        } catch (err: any) {
            console.error(err);
            setResult({ error: err.message || "Failed to register document" });
        } finally {
            setLoading(false);
        }
    }

    function copyToClipboard(text: string) {
        navigator.clipboard.writeText(text);
        alert("Copied to clipboard!");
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
                        filter: 'drop-shadow(0 0 20px rgba(99, 102, 241, 0.5))'
                    }}>
                        📝
                    </div>
                    <h2>Register Document</h2>
                    <p style={{ color: 'var(--color-text-tertiary)' }}>
                        Register your document on the blockchain for immutable tracking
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
                                placeholder="e.g., RP-500"
                                value={trackingId}
                                onChange={e => setTrackingId(e.target.value)}
                            />
                        </div>

                        {/* Mode Toggle */}
                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: 'var(--spacing-sm)',
                                color: 'var(--color-text-secondary)',
                                fontSize: '0.875rem',
                                fontWeight: 600
                            }}>
                                Document Type
                            </label>
                            <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                <button
                                    onClick={() => setMode("text")}
                                    className={mode === "text" ? "btn-primary" : "btn-secondary"}
                                    style={{ flex: 1 }}
                                >
                                    📄 Paste Text
                                </button>
                                <button
                                    onClick={() => setMode("pdf")}
                                    className={mode === "pdf" ? "btn-primary" : "btn-secondary"}
                                    style={{ flex: 1 }}
                                >
                                    📎 Upload PDF
                                </button>
                            </div>
                        </div>

                        {/* Content Input */}
                        {mode === "text" ? (
                            <div>
                                <label style={{
                                    display: 'block',
                                    marginBottom: 'var(--spacing-sm)',
                                    color: 'var(--color-text-secondary)',
                                    fontSize: '0.875rem',
                                    fontWeight: 600
                                }}>
                                    Document Content
                                </label>
                                <textarea
                                    placeholder="Paste your document content here..."
                                    value={content}
                                    onChange={e => setContent(e.target.value)}
                                    style={{ minHeight: '150px' }}
                                />
                            </div>
                        ) : (
                            <div>
                                <label style={{
                                    display: 'block',
                                    marginBottom: 'var(--spacing-sm)',
                                    color: 'var(--color-text-secondary)',
                                    fontSize: '0.875rem',
                                    fontWeight: 600
                                }}>
                                    Upload PDF File
                                </label>
                                <div style={{
                                    border: '2px dashed var(--color-border)',
                                    borderRadius: 'var(--radius-lg)',
                                    padding: 'var(--spacing-xl)',
                                    textAlign: 'center',
                                    background: 'var(--color-bg-secondary)',
                                    transition: 'all var(--transition-base)'
                                }}>
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        onChange={e => setFile(e.target.files?.[0] || null)}
                                        style={{
                                            display: 'block',
                                            margin: '0 auto',
                                            padding: 'var(--spacing-sm)',
                                            cursor: 'pointer'
                                        }}
                                    />
                                    {file && (
                                        <p style={{
                                            marginTop: 'var(--spacing-md)',
                                            color: 'var(--color-success)',
                                            fontSize: '0.875rem'
                                        }}>
                                            ✓ Selected: <strong>{file.name}</strong>
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Info Box */}
                        <div className="alert-info">
                            <strong>🔒 Normalization Layer</strong>
                            <p style={{ margin: '0.5rem 0 0', fontSize: '0.875rem' }}>
                                Content is extracted and normalized before hashing to ensure cross-format consistency.
                            </p>
                        </div>

                        {/* Submit Button */}
                        <button
                            onClick={handleRegister}
                            disabled={loading || !trackingId || (mode === "text" && !content) || (mode === "pdf" && !file)}
                            className="btn-primary btn-lg"
                            style={{ width: '100%' }}
                        >
                            {loading ? (
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    <div className="spinner-sm"></div>
                                    Processing...
                                </span>
                            ) : (
                                "🚀 Register on Blockchain"
                            )}
                        </button>
                    </div>
                </div>

                {/* Result Display */}
                {result && (
                    <div className="animate-slideUp" style={{ marginTop: 'var(--spacing-xl)' }}>
                        {result.error ? (
                            <div className="alert-error">
                                <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>⚠️ Error</h3>
                                <p style={{ margin: 0 }}>{result.error}</p>
                            </div>
                        ) : (
                            <div className="alert-success">
                                <h3 style={{ marginBottom: 'var(--spacing-md)' }}>✅ Success!</h3>
                                <div style={{
                                    background: 'var(--color-bg-secondary)',
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: 'var(--spacing-md)'
                                }}>
                                    <p style={{ marginBottom: 'var(--spacing-sm)' }}>
                                        <strong>Tracking ID:</strong> {result.tracking_id}
                                    </p>
                                    <p style={{ marginBottom: 'var(--spacing-sm)' }}>
                                        <strong>Document Hash:</strong>
                                    </p>
                                    <div style={{
                                        display: 'flex',
                                        gap: 'var(--spacing-sm)',
                                        alignItems: 'center'
                                    }}>
                                        <code style={{
                                            flex: 1,
                                            wordBreak: 'break-all',
                                            padding: 'var(--spacing-sm)',
                                            background: 'var(--color-bg-tertiary)',
                                            borderRadius: 'var(--radius-sm)',
                                            fontSize: '0.75rem'
                                        }}>
                                            {result.document_hash}
                                        </code>
                                        <button
                                            onClick={() => copyToClipboard(result.document_hash)}
                                            className="btn-secondary btn-sm"
                                        >
                                            📋 Copy
                                        </button>
                                    </div>
                                </div>
                                <p style={{ margin: 0, fontSize: '0.875rem' }}>
                                    💡 Save this hash to verify document integrity later using Zero-Knowledge Proofs!
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
