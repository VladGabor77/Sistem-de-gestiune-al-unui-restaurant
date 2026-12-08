import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "aceasta-este-parola-mea-secreta-care-nu-va-fi-sparta-niciodata-ok";

export function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Neautorizat: Lipsește token-ul de acces" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ error: "Token invalid sau expirat" });
    }
}