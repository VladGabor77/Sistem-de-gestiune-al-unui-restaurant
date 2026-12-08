import { Link } from "react-router-dom";

export default function DesprePage() {
    return (
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <div style={{ marginBottom: "16px" }}>
                <Link to="/" className="btn-secondary" style={{ textDecoration: "none", display: "inline-block" }}>
                    ← Înapoi la comenzi
                </Link>
            </div>

            <div className="panel">
                <h2>Despre Byte & Bite</h2>
                <p style={{ color: "var(--text-muted)" }}>
                    Sistem modern de gestiune a comenzilor pentru restaurante, dezvoltat cu React, Express și MariaDB.
                </p>
                <ul style={{ paddingLeft: "20px", color: "var(--text-main)" }}>
                    <li>Autentificare securizată prin token-uri JWT.</li>
                    <li>Urmărire în timp real a procesului de preparare în bucătărie.</li>
                    <li>Organizare pe categorii de preparate specifice.</li>
                </ul>
            </div>
        </div>
    );
}