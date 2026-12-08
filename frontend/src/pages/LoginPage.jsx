import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [parola, setParola] = useState("");
    const [eroare, setEroare] = useState("");
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setEroare("");

        if (!email.trim() || !parola.trim()) {
            setEroare("Completează toate câmpurile.");
            return;
        }

        try {
            setLoading(true);
            await login(email.trim(), parola);
            navigate("/");
        } catch (err) {
            setEroare(err.message || "Email sau parolă greșită.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ maxWidth: "400px", margin: "40px auto" }}>
            <div className="panel">
                <h2>Autentificare</h2>

                {eroare && (
                    <div
                        style={{
                            color: "#ff4444",
                            backgroundColor: "rgba(255, 68, 68, 0.1)",
                            border: "1px solid #ff4444",
                            borderRadius: "8px",
                            padding: "10px 14px",
                            marginBottom: "16px",
                            fontWeight: "bold",
                            fontSize: "0.9rem",
                            boxShadow: "0 0 10px rgba(255, 68, 68, 0.3)"
                        }}
                    >
                        ⚠️ {eroare}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <label>
                        Email:
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ex. ana@byteandbite.local"
                        />
                    </label>

                    <label>
                        Parolă:
                        <input
                            type="password"
                            value={parola}
                            onChange={(e) => setParola(e.target.value)}
                            placeholder="••••••••"
                        />
                    </label>

                    <button type="submit" className="btn" disabled={loading} style={{ width: "100%", marginTop: "12px" }}>
                        {loading ? "Se verifică..." : "Intră în cont"}
                    </button>
                </form>

                <p style={{ marginTop: "20px", fontSize: "0.9rem", color: "var(--text-muted)", textAlign: "center" }}>
                    Nu ai cont? <Link to="/register">Înregistrează-te</Link>
                </p>
            </div>
        </div>
    );
}