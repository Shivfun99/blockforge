const API = "http://127.0.0.1:8000";

export async function registerDocument(trackingId: string, content?: string, file?: File) {
    const formData = new FormData();
    formData.append("tracking_id", trackingId);
    if (content) formData.append("content", content);
    if (file) formData.append("file", file);

    return fetch(`${API}/documents/register`, {
        method: "POST",
        body: formData, // No headers needed, fetch sets boundary automatically for FormData
    }).then(async res => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.detail || "Registration failed");
        return data;
    });
}

export async function listDocuments() {
    return fetch(`${API}/documents`).then(res => res.json());
}

export async function updateDocumentStatus(trackingId: string, newStatus: number) {
    return fetch(`${API}/documents/status?tracking_id=${trackingId}&new_status=${newStatus}`, {
        method: "POST"
    }).then(res => res.json());
}

export async function verifyIntegrity(trackingId: string, hash: string) {
    return fetch(
        `${API}/proofs/verify/${trackingId}?document_hash=${hash}`
    ).then(async res => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.detail || "Verification failed");
        return data;
    });
}
