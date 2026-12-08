import "dotenv/config";
import app from "./app.js";
import { pool } from "./db.js";

// Setăm o valoare fallback de 32+ caractere dacă nu există în .env
const jwtSecret = process.env.JWT_SECRET || "cheie_secreta_fallback_pentru_dev_minim_32_caractere_xyz";

if (!jwtSecret || jwtSecret.length < 32) {
    console.error("JWT_SECRET lipsește sau e prea scurt (minimum 32 de caractere).");
    process.exit(1);
}

const PORT = Number(process.env.PORT) || 3001;

try {
    await pool.query("SELECT 1");
    console.log("Conectat la MariaDB");
} catch (err) {
    console.error("Nu mă pot conecta la baza de date:", err.message);
    process.exit(1);
}

app.listen(PORT, () => {
    console.log(`API pornit pe http://localhost:${PORT}`);
});