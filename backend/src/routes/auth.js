import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET || "aceasta-este-parola-mea-secreta-care-nu-va-fi-sparta-niciodata-ok";

// Înregistrare
router.post("/register", async (req, res, next) => {
    try {
        const { nume, email, parola } = req.body || {};

        if (!nume || !nume.trim()) {
            return res.status(400).json({ error: "Numele este obligatoriu." });
        }
        if (!email || !email.trim()) {
            return res.status(400).json({ error: "Emailul este obligatoriu." });
        }
        if (!parola || parola.length < 8) {
            return res.status(400).json({ error: "Parola trebuie să aibă cel puțin 8 caractere." });
        }

        const emailCurat = email.trim().toLowerCase();

        const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [emailCurat]);
        if (existing.length > 0) {
            return res.status(400).json({ error: "Acest email este deja înregistrat." });
        }

        const parolaHash = await bcrypt.hash(parola, 10);

        const [result] = await pool.query(
            "INSERT INTO users (nume, email, parola_hash) VALUES (?, ?, ?)",
            [nume.trim(), emailCurat, parolaHash]
        );

        const user = { id: result.insertId, nume: nume.trim(), email: emailCurat };
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" });

        res.status(201).json({ user, token });
    } catch (err) {
        console.error("Eroare la register:", err);
        next(err);
    }
}); 

// Login
router.post("/login", async (req, res, next) => {
    try {
        const { email, parola } = req.body || {};

        if (!email || !parola) {
            return res.status(400).json({ error: "Emailul și parola sunt obligatorii." });
        }

        const emailCurat = email.trim().toLowerCase();

        const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [emailCurat]);
        if (rows.length === 0) {
            return res.status(400).json({ error: "Email sau parolă greșită." });
        }

        const userRow = rows[0];
        const parolaCorecta = await bcrypt.compare(parola, userRow.parola_hash);

        if (!parolaCorecta) {
            return res.status(400).json({ error: "Email sau parolă greșită." });
        }

        const user = { id: userRow.id, nume: userRow.nume, email: userRow.email };
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" });

        res.json({ user, token });
    } catch (err) {
        console.error("Eroare la login:", err);
        next(err);
    }
});

// User Curent
router.get("/me", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.status(401).json({ error: "Neautorizat" });

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, JWT_SECRET);

        const [rows] = await pool.query("SELECT id, nume, email FROM users WHERE id = ?", [decoded.id]);
        if (rows.length === 0) return res.status(401).json({ error: "Utilizatorul nu există" });

        res.json({ user: rows[0] });
    } catch (err) {
        res.status(401).json({ error: "Token invalid" });
    }
});

export default router;