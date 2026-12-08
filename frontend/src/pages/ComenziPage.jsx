import { useEffect, useState } from "react";
import { fetchCategorii, fetchComenzi, createComanda, updateComanda } from "../api.js";
import ComandaForm from "../components/ComandaForm.jsx";
import ComandaCard from "../components/ComandaCard.jsx";

export default function ComenziPage() {
    const [comenzi, setComenzi] = useState([]);
    const [categorii, setCategorii] = useState([]);
    const [loading, setLoading] = useState(true);
    const [eroare, setEroare] = useState("");

    useEffect(() => {
        Promise.all([fetchComenzi(), fetchCategorii()])
            .then(([comenziData, categoriiData]) => {
                setComenzi(comenziData);
                setCategorii(categoriiData);
            })
            .catch((err) => setEroare(err.message))
            .finally(() => setLoading(false));
    }, []);

    async function handleAddComanda(nouaComanda) {
        const comandaCreata = await createComanda(nouaComanda);
        setComenzi((prev) => [comandaCreata, ...prev]);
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

    const totalComenzi = comenzi.length;
    const finalizate = comenzi.filter((c) => !c.inPreparare).length;
    const inPreparare = comenzi.filter((c) => c.inPreparare).length;
    const procent = totalComenzi > 0 ? Math.round((finalizate / totalComenzi) * 100) : 0;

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
                    <span style={{ fontSize: "1.8rem", fontWeight: "bold", color: "var(--neon-green)" }}>
                        {procent}%
                    </span>
                </div>

                <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${procent}%` }}></div>
                </div>
            </div>

            {/* Formular + Lista */}
            <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "24px" }}>
                <div className="panel" style={{ alignSelf: "start" }}>
                    <h3>Adaugă Comandă Nouă</h3>
                    <ComandaForm categorii={categorii} onSubmit={handleAddComanda} />
                </div>

                <div>
                    {eroare && <p className="error">{eroare}</p>}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
                        {comenzi.map((comanda) => (
                            <ComandaCard
                                key={comanda.id}
                                comanda={comanda}
                                onTogglePreparare={handleTogglePreparare}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}