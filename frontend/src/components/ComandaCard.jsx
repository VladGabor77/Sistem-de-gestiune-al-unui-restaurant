import { Link } from "react-router-dom";
import { ETICHETE_CATEGORIE } from "../constants.js";

const ICONITE_CATEGORII = {
    "Aperitive & Gustări": "🥗",
    "Ciorbe & Supe": "🍲",
    "Feluri Principale & Grătar": "🍔",
    "Pizza & Paste": "🍕",
    "Deserturi": "🍰",
    "Băuturi Calde": "☕",
    "Răcoritoare & Cocktailuri": "🥤"
};

export default function ComandaCard({ comanda, onTogglePreparare }) {
    const iconita = ICONITE_CATEGORII[comanda.categorie_nume] || "🍽️";

    return (
        <div className="panel" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <span className={`badge badge-${comanda.eticheta}`}>
                        {ETICHETE_CATEGORIE[comanda.eticheta] || "Preparat"}
                    </span>

                    <label style={{ flexDirection: "row", alignItems: "center", gap: "8px", margin: 0, cursor: "pointer" }}>
                        <input
                            type="checkbox"
                            className="neon-checkbox"
                            checked={!comanda.inPreparare}
                            onChange={() => onTogglePreparare(comanda.id, !comanda.inPreparare)}
                        />
                        <span style={{ fontSize: "0.85rem" }}>
                            {comanda.inPreparare ? (
                                <>
                                    <span className="dot-active"></span> În preparare
                                </>
                            ) : (
                                <>
                                    <span className="dot-ready"></span> Gata
                                </>
                            )}
                        </span>
                    </label>
                </div>

                <h3 style={{ margin: "0 0 10px 0", fontSize: "1.2rem", textDecoration: !comanda.inPreparare ? "line-through" : "none", opacity: !comanda.inPreparare ? 0.6 : 1 }}>
                    {comanda.titlu}
                </h3>

                {comanda.categorie_nume && (
                    <span style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", padding: "4px 10px", borderRadius: "20px", fontSize: "0.8rem", color: "var(--text-main)" }}>
                        {iconita} {comanda.categorie_nume}
                    </span>
                )}
            </div>

            <div style={{ marginTop: "20px", textAlign: "right" }}>
                <Link to={`/comenzi/${comanda.id}`} className="btn" style={{ textDecoration: "none", fontSize: "0.85rem", padding: "6px 12px" }}>
                    Vezi detalii →
                </Link>
            </div>
        </div>
    );
}