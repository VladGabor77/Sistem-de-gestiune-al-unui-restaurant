import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchCategorii, fetchComanda, deleteComanda, updateComanda } from "../api.js";
import ComandaForm from "../components/ComandaForm.jsx";
import { ETICHETE_CATEGORIE } from "../constants.js";

export default function ComandaDetaliuPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [comanda, setComanda] = useState(null);
    const [categorii, setCategorii] = useState([]);
    const [editare, setEditare] = useState(false);
    const [loading, setLoading] = useState(true);
    const [eroare, setEroare] = useState("");

    useEffect(() => {
        setLoading(true);
        Promise.all([fetchComanda(id), fetchCategorii()])
            .then(([comandaData, categoriiData]) => {
                setComanda(comandaData);
                setCategorii(categoriiData);
            })
            .catch((err) => setEroare(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    async function handleTogglePreparare() {
        try {
            const comandaModificata = await updateComanda(comanda.id, {
                inPreparare: !comanda.inPreparare,
            });
            setComanda(comandaModificata);
        } catch (err) {
            setEroare(err.message);
        }
    }

    async function handleUpdate(dateActualizate) {
        try {
            const comandaModificata = await updateComanda(comanda.id, dateActualizate);
            setComanda(comandaModificata);
            setEditare(false);
        } catch (err) {
            setEroare(err.message);
        }
    }

    async function handleDelete() {
        if (!window.confirm("Sigur vrei să ștergi această comandă?")) return;
        try {
            await deleteComanda(comanda.id);
            navigate("/", { replace: true });
        } catch (err) {
            setEroare(err.message);
        }
    }

    if (loading) return <div className="panel"><p>Se încarcă detaliile comandei...</p></div>;
    if (eroare) return <div className="panel"><p className="error">{eroare}</p><Link to="/" className="btn">← Înapoi la comenzi</Link></div>;
    if (!comanda) return null;

    return (
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <div style={{ marginBottom: "16px" }}>
                <Link to="/" className="btn" style={{ textDecoration: "none", background: "#334155", color: "#fff" }}>
                    ← Înapoi la comenzi
                </Link>
            </div>

            <div className="panel">
                {!editare ? (
                    <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                            <span className="badge" style={{ background: "var(--badge-fel-principal)" }}>
                                {ETICHETE_CATEGORIE[comanda.eticheta] || "Preparat"}
                            </span>

                            <label style={{ flexDirection: "row", alignItems: "center", gap: "8px", margin: 0, cursor: "pointer" }}>
                                <input
                                    type="checkbox"
                                    checked={!comanda.inPreparare}
                                    onChange={handleTogglePreparare}
                                    style={{ width: "18px", height: "18px", cursor: "pointer" }}
                                />
                                <span>
                                    {comanda.eticheta && comanda.inPreparare ? (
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

                        <h2 style={{ fontSize: "1.8rem", marginBottom: "12px" }}>{comanda.titlu}</h2>

                        {comanda.categorie_nume && (
                            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                📂 Categorie: <strong style={{ color: "var(--text-main)" }}>{comanda.categorie_nume}</strong>
                            </p>
                        )}

                        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "24px" }}>
                            Adăugată la: {new Date(comanda.created_at).toLocaleString("ro-RO")}
                        </p>

                        <div style={{ display: "flex", gap: "12px", marginTop: "24px", paddingTop: "16px", borderTop: "1px solid var(--border-color)" }}>
                            <button className="btn" onClick={() => setEditare(true)}>
                                Editează
                            </button>
                            <button className="btn-danger" onClick={handleDelete}>
                                Șterge comanda
                            </button>
                        </div>
                    </div>
                ) : (
                    <div>
                        <h3>Editare Comandă</h3>
                        <ComandaForm
                            comandaInitiala={comanda}
                            categorii={categorii}
                            onSubmit={handleUpdate}
                            onCancel={() => setEditare(false)}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}