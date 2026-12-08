import { useEffect, useState } from "react";
import { fetchCategorii, fetchComenzi, createComanda, updateComanda } from "../api.js";
import ComandaForm from "../components/ComandaForm.jsx";
import ComandaCard from "../components/ComandaCard.jsx";

export default function ComenziPage() {
    const [comenzi, setComenzi] = useState([]);
    const [categorii, setCategorii] = useState([]);
    const [loading, setLoading] = useState(true);
    const [eroare, setEroare] = useState("");

    // Stări pentru Căutare și Filtrare
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("toate"); // "toate" | "in_preparare" | "gata"

    useEffect(() => {
        Promise.all([fetchComenzi(), fetchCategorii()])
            .then(([comenziData, categoriiData]) => {
                setComenzi(Array.isArray(comenziData) ? comenziData : []);
                setCategorii(Array.isArray(categoriiData) ? categoriiData : []);
            })
            .catch((err) => setEroare(err.message))
            .finally(() => setLoading(false));
    }, []);

    async function handleAddComanda(nouaComanda) {
        try {
            const comandaCreata = await createComanda(nouaComanda);
            setComenzi((prev) => [comandaCreata, ...prev]);
        } catch (err) {
            alert("Eroare la adăugarea comenzii: " + err.message);
        }
    }

    async function handleTogglePreparare(id, stareaNoua) {
        try {
            const comandaModificata = await updateComanda(id, { inPreparare: stareaNoua });
            setComenzi((prev) =>
                prev.map((c) => (c.id === id ? comandaModificata : c))
            );
        } catch (err) {
            alert(err.message);
        }
    }

    // Helper flexibil pentru verificarea stării de preparare
    const checkInPreparare = (comanda) => {
        if (typeof comanda.inPreparare === "boolean") return comanda.inPreparare;
        if (typeof comanda.in_preparare === "boolean") return comanda.in_preparare;
        if (typeof comanda.inPreparare === "number") return comanda.inPreparare === 1;
        if (typeof comanda.in_preparare === "number") return comanda.in_preparare === 1;
        if (comanda.status) return comanda.status === "in_preparare" || comanda.status === "in preparare";
        return false;
    };

    // Funcție de curățare diacritice și caractere speciale
    const normalizeText = (text) => {
        return String(text || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "") // Elimină diacriticele (ș -> s, ă -> a)
            .toLowerCase();
    };

    const totalComenzi = comenzi.length;
    const inPreparareCount = comenzi.filter((c) => checkInPreparare(c)).length;
    const finalizate = totalComenzi - inPreparareCount;
    const procent = totalComenzi > 0 ? Math.round((finalizate / totalComenzi) * 100) : 0;

    // Căutare multi-cuvânt permisivă
    const comenziFiltrate = comenzi.filter((comanda) => {
        const inPrep = checkInPreparare(comanda);

        // 1. Filtrare după status
        let matchesStatus = true;
        if (filterStatus === "gata") {
            matchesStatus = !inPrep;
        } else if (filterStatus === "in_preparare") {
            matchesStatus = inPrep;
        }

        // 2. Căutare Text
        const termNormalized = normalizeText(searchTerm).trim();
        if (!termNormalized) return matchesStatus;

        // Construim un text unificat cu toate informațiile din comandă
        const rawText = Object.values(comanda)
            .map((val) => (typeof val === "object" && val !== null ? Object.values(val).join(" ") : String(val || "")))
            .join(" ");

        const textComandaNormalized = normalizeText(rawText);

        // Împărțim căutarea în cuvinte separate (ex: "fel", "principal")
        const searchWords = termNormalized.split(/\s+/);

        // Verificăm dacă fiecare cuvânt tastaț există în textul comenzii
        const matchesSearch = searchWords.every((word) => textComandaNormalized.includes(word));

        return matchesStatus && matchesSearch;
    });

    if (loading) return <p className="panel">Se încarcă comenzile...</p>;

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {/* Bara de Progres */}
            <div className="panel">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <h2 style={{ margin: 0 }}>Progres Bucătărie</h2>
                        <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                            {finalizate} din {totalComenzi} comenzi sunt gata
                        </span>
                    </div>
                    <span style={{ fontSize: "1.8rem", fontWeight: "bold", color: "var(--code-green, #34d399)" }}>
                        {procent}%
                    </span>
                </div>

                <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${procent}%` }}></div>
                </div>
            </div>

            {/* Formular + Lista cu Căutare & Filtre */}
            <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "24px" }}>
                <div className="panel" style={{ alignSelf: "start" }}>
                    <h3>Adaugă Comandă Nouă</h3>
                    <ComandaForm categorii={categorii} onSubmit={handleAddComanda} />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {/* Bară Căutare Live + Filtre */}
                    <div className="panel" style={{ padding: "14px 18px" }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "space-between", alignItems: "center" }}>
                            <div style={{ flex: "1 1 220px" }}>
                                <input
                                    type="text"
                                    placeholder="🔍 Caută comenzi..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{ margin: 0 }}
                                />
                            </div>

                            <div style={{ display: "flex", gap: "8px" }}>
                                <button
                                    type="button"
                                    className={filterStatus === "toate" ? "btn-filter active" : "btn-filter"}
                                    onClick={() => setFilterStatus("toate")}
                                >
                                    Toate ({totalComenzi})
                                </button>
                                <button
                                    type="button"
                                    className={filterStatus === "in_preparare" ? "btn-filter active" : "btn-filter"}
                                    onClick={() => setFilterStatus("in_preparare")}
                                >
                                    În preparare ({inPreparareCount})
                                </button>
                                <button
                                    type="button"
                                    className={filterStatus === "gata" ? "btn-filter active" : "btn-filter"}
                                    onClick={() => setFilterStatus("gata")}
                                >
                                    Gata ({finalizate})
                                </button>
                            </div>
                        </div>
                    </div>

                    {eroare && <p className="error">{eroare}</p>}

                    {comenziFiltrate.length === 0 ? (
                        <div className="panel" style={{ textAlign: "center", color: "var(--text-muted)", padding: "30px" }}>
                            {searchTerm || filterStatus !== "toate"
                                ? "Nicio comandă nu corespunde filtrelor selectate."
                                : "Nu există comenzi în listă."}
                        </div>
                    ) : (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
                            {comenziFiltrate.map((comanda) => (
                                <ComandaCard
                                    key={comanda.id}
                                    comanda={comanda}
                                    onTogglePreparare={handleTogglePreparare}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}