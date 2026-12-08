import { useState, useEffect } from "react";

// Mapare între tipul preparatului și cuvintele cheie din categorii
const MAPARE_CATEGORII = {
    "fel-principal": ["Aperitive", "Ciorbe", "Feluri", "Pizza", "Grătar", "Paste", "Gătit"],
    "desert": ["Desert", "Deserturi", "Prajituri"],
    "bautura": ["Băuturi", "Răcoritoare", "Cocktailuri", "Sucuri", "Cafea"]
};

export default function ComandaForm({ comandaInitiala, categorii, onSubmit, onCancel }) {
    const [titlu, setTitlu] = useState(comandaInitiala?.titlu || "");
    const [eticheta, setEticheta] = useState(comandaInitiala?.eticheta || "fel-principal");
    const [categorieId, setCategorieId] = useState(comandaInitiala?.categorie_id || "");
    const [eroare, setEroare] = useState("");

    // Filtrare categorii în funcție de eticheta selectată
    const categoriiFiltrate = categorii.filter((cat) => {
        const cuvinteCheie = MAPARE_CATEGORII[eticheta] || [];
        return cuvinteCheie.some((ck) => cat.nume.toLowerCase().includes(ck.toLowerCase()));
    });

    // Resetăm categoria dacă cea selectată nu se află în lista filtrată
    useEffect(() => {
        if (categorieId) {
            const esteValida = categoriiFiltrate.some((c) => c.id === Number(categorieId));
            if (!esteValida) {
                setCategorieId("");
            }
        }
    }, [eticheta, categorii]);

    async function handleSubmit(e) {
        e.preventDefault();

        if (!titlu.trim()) {
            setEroare("Titlul este obligatoriu.");
            return;
        }

        if (!categorieId) {
            setEroare("Te rugăm să selectezi o categorie validă.");
            return;
        }

        setEroare("");
        await onSubmit({
            titlu: titlu.trim(),
            eticheta,
            categorie_id: Number(categorieId),
            inPreparare: comandaInitiala ? comandaInitiala.inPreparare : true,
        });

        if (!comandaInitiala) {
            setTitlu("");
            setCategorieId("");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            {eroare && <p style={{ color: "#ef4444", fontSize: "0.85rem", marginBottom: "10px" }}>{eroare}</p>}

            <label>
                Titlu preparat:
                <input
                    type="text"
                    value={titlu}
                    onChange={(e) => setTitlu(e.target.value)}
                    placeholder="ex. Ciocolată caldă"
                />
            </label>

            <label>
                Tip preparat:
                <select
                    value={eticheta}
                    onChange={(e) => setEticheta(e.target.value)}
                >
                    <option value="fel-principal">Fel Principal</option>
                    <option value="desert">Desert</option>
                    <option value="bautura">Băutură</option>
                </select>
            </label>

            <label>
                Categorie restaurant:
                <select value={categorieId} onChange={(e) => setCategorieId(e.target.value)}>
                    <option value="">-- Selectează o categorie --</option>
                    {categoriiFiltrate.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.nume}
                        </option>
                    ))}
                </select>
            </label>

            <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
                <button type="submit" className="btn">
                    {comandaInitiala ? "Salvează modificările" : "Adaugă comandă"}
                </button>
                {onCancel && (
                    <button type="button" className="btn-secondary" onClick={onCancel}>
                        Renunță
                    </button>
                )}
            </div>
        </form>
    );
}