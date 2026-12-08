import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function RegisterPage() {
    const [nume, setNume] = useState("");
    const [email, setEmail] = useState("");
    const [parola, setParola] = useState("");
    const [eroare, setEroare] = useState("");
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setEroare("");

        if (!nume.trim() || !email.trim()) {
            setEroare("Toate câmpurile sunt obligatorii.");
            return;
        }

        if (parola.length < 8) {
            setEroare("Parola trebuie să conțină cel puțin 8 caractere.");
            return;
        }

        try {
            setLoading(true);
            await register(nume.trim(), email.trim(), parola);
            navigate("/");
        } catch (err) {
            setEroare(err.message || "Eroare la crearea contului.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ maxWidth: "400px", margin: "40px auto" }}>
            <div className="panel">
                <h2>Cont nou</h2>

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
                        Nume complet:
                        <input
                            type="text"
                            value={nume}
                            onChange={(e) => setNume(e.target.value)}
                            placeholder="ex. Vlad Gabor"
                            required
                        />
                    </label>

                    <label>
                        Email:
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ex. alex@byteandbite.local"
                            required
                        />
                    </label>

                    <label>
                        Parolă (min. 8 caractere):
                        <input
                            type="password"
                            value={parola}
                            onChange={(e) => setParola(e.target.value)}
                            placeholder="••••••••"
                            minLength={8}
                            required
                        />
                    </label>

                    <button
                        type="submit"
                        className="btn"
                        disabled={loading}
                        style={{ width: "100%", marginTop: "12px" }}
                    >
                        {loading ? "Se creează contul..." : "Creează cont"}
                    </button>
                </form>

                <p style={{ marginTop: "20px", fontSize: "0.9rem", color: "var(--text-muted)", textAlign: "center" }}>
                    Ai deja cont? <Link to="/login">Autentifică-te</Link>
                </p>
            </div>
        </div>
    );
}