import express from "express";
import cors from "cors";
import comenziRouter from "./routes/comenzi.js";
import categoriiRouter from "./routes/categorii.js";
import authRouter from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();

// 1. CORS
app.use(cors({
    origin: true,
    credentials: true
}));

// 2. PARSARE JSON (Trebuie sa fie OBLIGATORIU inainte de rute!)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Rute
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

app.use("/auth", authRouter);
app.use("/comenzi", requireAuth, comenziRouter);
app.use("/categorii", categoriiRouter);

// 4. Erori
app.use((req, res) => {
    res.status(404).json({ error: "Ruta nu există" });
});

app.use((err, req, res, next) => {
    if (err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({ error: "Categoria nu există" });
    }

    console.error("Eroare backend:", err);
    const status = err.status || 500;
    res.status(status).json({ error: status === 500 ? "Eroare internă" : err.message });
});

export default app;