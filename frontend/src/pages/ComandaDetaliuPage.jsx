import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ComandaForm from "../components/ComandaForm.jsx";
import { deleteComanda, fetchCategorii, fetchComanda, updateComanda } from "../api.js";
import { ETICHETE_CATEGORIE } from "../constants.js"; import styles from "./ComandaDetaliuPage.module.css";

export default function ComandaDetaliuPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [comanda, setComanda] = useState(null);
    const [categorii, setCategorii] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editare, setEditare] = useState(false);

    useEffect(() => {
        let ignore = false;
        Promise.all([fetchComanda(id), fetchCategorii()])
            .then(([dateComanda, dateCategorii]) => {
                if (!ignore) {
                    setComanda(dateComanda);
                    setCategorii(dateCategorii);
                    setError(null);
                }
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });
        return () => {
            ignore = true;
        };
    }, [id]);

    async function handleSave(modificari) {
        const actualizat = await updateComanda(comanda.id, modificari);
        setComanda(actualizat);
        setEditare(false);
    }

    async function handleDelete() {
        if (!window.confirm(`Ștergi "${comanda.titlu}"?`)) return;
        try {
            await deleteComanda(comanda.id);
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) {
        return (
            <p className="info" data-testid="loading">
                Se încarcă...
            </p>
        );
    }

    if (error && !comanda) {
        return (
            <section className="panel">
                <p className="error" data-testid="error">
                    Comanda nu a putut fi încărcată: {error}
                </p>
                <Link to="/">Înapoi la listă</Link>
            </section>
        );
    }

    return (
        <section className={`panel ${styles.detail}`} data-testid="detail">
            <Link to="/" className={styles.back}>Înapoi la listă</Link>
            {editare ? (
                <>
                    <h2>Editează comandă</h2>
                    <ComandaForm
                        categorii={categorii}
                        initial={comanda}
                        onSubmit={handleSave}
                        submitLabel="Salvează"
                        resetDupaSalvare={false}
                        arataStatus
                    />
                    <button className={styles.cancel} onClick={() => setEditare(false)}>
                        Renunță
                    </button>
                </>
            ) : (
                <>
                    <h2 className={!comanda.inPreparare ? styles.done : undefined} data-testid="detail-title">
                        {comanda.titlu}
                    </h2>
                    <dl className={styles.fields}>
                        <dt>Tip preparat</dt>
                        <dd>
                            <span className={`badge badge-${comanda.eticheta}`}>
                                {ETICHETE_LABEL[comanda.eticheta]}
                            </span>
                        </dd>
                        <dt>Categorie</dt>
                        <dd>{comanda.categorie_nume ?? "Fără categorie"}</dd>
                        <dt>Status</dt>
                        <dd>{comanda.inPreparare ? "În preparare" : "Finalizată"}</dd>
                        <dt>Creat la</dt>
                        <dd>{new Date(comanda.created_at).toLocaleString("ro-RO")}</dd>
                    </dl>
                    {error && (
                        <p className="error" data-testid="error">
                            {error}
                        </p>
                    )}
                    <div className={styles.actions}>
                        <button className="btn" onClick={() => setEditare(true)} data-testid="detail-edit">
                            Editează
                        </button>
                        <button className="btn-danger" onClick={handleDelete} data-testid="detail-delete">
                            Șterge
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}