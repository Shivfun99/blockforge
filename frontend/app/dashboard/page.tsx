"use client";
import { getRole } from "../../lib/auth";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Dashboard() {
    const [role, setRoleState] = useState<string | null>(null);

    useEffect(() => {
        setRoleState(getRole());
    }, []);

    if (!role) return <p>Loading...</p>;

    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <h2>Dashboard ({role.toUpperCase()})</h2>
            <nav>
                <ul style={{ listStyle: "none", padding: 0 }}>
                    {role === "citizen" && (
                        <>
                            <li><Link href="/register">Register Document (IPFS Demo)</Link></li>
                            <li><Link href="/verify">Verify Integrity (ZKP)</Link></li>
                        </>
                    )}

                    {role === "officer" && (
                        <li><Link href="/officer">Update Delivery Status (Portal Workflow)</Link></li>
                    )}

                    {role === "admin" && (
                        <>
                            <li><Link href="/admin">Court Verification Panel</Link></li>
                            <li><Link href="/verify">Audit ZKP Proofs</Link></li>
                        </>
                    )}
                    <hr />
                    <li><Link href="/">Logout / Switch Role</Link></li>
                </ul>
            </nav>
        </div>
    );
}
