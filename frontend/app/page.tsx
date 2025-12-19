"use client";
import { setRole } from "../lib/auth";
import { useRouter } from "next/navigation";

export default function Login() {
    const router = useRouter();

    function select(role: string) {
        setRole(role);
        router.push("/dashboard");
    }

    return (
        <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <h1>BlockForge</h1>
            <h3>Select Role (Hackathon Demo)</h3>
            <div style={{ display: "flex", gap: "1rem" }}>
                <button onClick={() => select("citizen")}>Citizen</button>
                <button onClick={() => select("officer")}>Postal Officer</button>
                <button onClick={() => select("admin")}>Court / Admin</button>
            </div>
        </main>
    );
}
