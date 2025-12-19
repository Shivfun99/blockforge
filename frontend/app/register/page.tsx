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

    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <Link href="/dashboard">← Back to Dashboard</Link>
            <h2>Register Document</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "500px" }}>
                <input
                    placeholder="Tracking ID (e.g. RP-500)"
                    value={trackingId}
                    onChange={e => setTrackingId(e.target.value)}
                    style={{ padding: "0.5rem" }}
                />

                <div style={{ display: "flex", gap: "1rem" }}>
                    <button
                        onClick={() => setMode("text")}
                        style={{
                            flex: 1, padding: "0.5rem",
                            backgroundColor: mode === "text" ? "#0070f3" : "#eee",
                            color: mode === "text" ? "white" : "black",
                            border: "none", cursor: "pointer"
                        }}
                    >
                        Paste Text
                    </button>
                    <button
                        onClick={() => setMode("pdf")}
                        style={{
                            flex: 1, padding: "0.5rem",
                            backgroundColor: mode === "pdf" ? "#0070f3" : "#eee",
                            color: mode === "pdf" ? "white" : "black",
                            border: "none", cursor: "pointer"
                        }}
                    >
                        Upload PDF
                    </button>
                </div>

                {mode === "text" ? (
                    <textarea
                        placeholder="Paste document content here..."
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        style={{ padding: "0.5rem", height: "150px" }}
                    />
                ) : (
                    <div style={{
                        border: "2px dashed #ccc", padding: "2rem", textAlign: "center",
                        backgroundColor: "#fafafa"
                    }}>
                        <input
                            type="file"
                            accept=".pdf"
                            onChange={e => setFile(e.target.files?.[0] || null)}
                            style={{ display: "block", margin: "0 auto" }}
                        />
                        {file && <p style={{ marginTop: "1rem", fontSize: "0.9rem" }}>Selected: <b>{file.name}</b></p>}
                    </div>
                )}

                <div style={{ padding: "1rem", backgroundColor: "#f0f0f0", border: "1px dashed #ccc" }}>
                    <p style={{ margin: 0 }}><b>Normalization Layer:</b></p>
                    <small>Content is extracted and normalized before hashing to ensure cross-format consistency.</small>
                </div>

                <button
                    onClick={handleRegister}
                    disabled={loading || !trackingId || (mode === "text" && !content) || (mode === "pdf" && !file)}
                    style={{ padding: "1rem", cursor: "pointer", fontWeight: "bold" }}
                >
                    {loading ? "Processing..." : "Register on Blockchain"}
                </button>
            </div>

            {result && (
                <div style={{ marginTop: "2rem", padding: "1rem", borderRadius: "8px", border: result.error ? "1px solid red" : "1px solid green" }}>
                    <h3>{result.error ? "⚠️ Error" : "✅ Success"}</h3>
                    <pre style={{ backgroundColor: "#eee", padding: "1rem", borderRadius: "5px", overflow: "auto" }}>
                        {JSON.stringify(result, null, 2)}
                    </pre>
                    {!result.error && (
                        <div style={{ marginTop: "1rem" }}>
                            <p><b>Tracking ID:</b> {result.tracking_id}</p>
                            <p><b>Document Hash:</b> <code style={{ wordBreak: "break-all" }}>{result.document_hash}</code></p>
                            <p>💡 Copy the hash above to verify it using Zero-Knowledge Proofs!</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
