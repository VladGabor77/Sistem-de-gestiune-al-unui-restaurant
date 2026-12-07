import { useEffect, useState } from "react";
import ComandaList from "../components/ComandaList.jsx";
import ComandaForm from "../components/ComandaForm.jsx";
import {
    createComanda,
    deleteComanda,
    fetchCategorii,
    fetchComenzi,
    updateComanda,
} from "../api.js";
import styles from "./ComenziPage.module.css";

export default function ComenziPage() {
    const [comenzi, setComenzi] = useState([]);
    const [categorii, setCategorii] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;
        async function load() {
            try {
                const [dateComenzi, dateCategorii] = await Promise.all([
                    fetchComenzi(),
                    fetchCategorii(),
                ]);
                if (!ignore) {
                    setComenzi(dateComenzi);
                    setCategorii(dateCategorii);
                }
            } catch (err) {
                if (!ignore) setError(err.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }
        load();
        return () => {
            ignore = true;
        };
    }, []);

    async function handleAdd(comanda) {
        const creat = await createComanda(comanda);
        setComenzi((prev) => [creat, ...prev]);
    }

    async function handleToggle(id) {
        const comanda = comenzi.find((c) => c.id === id);
        try {
            const actualizat = await updateComanda(id, { inPreparare: !comanda.inPreparare });
            setComenzi((prev) => prev.map((c) => (c.id === id ? actualizat : c)));
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleDelete(id) {
        try {
            await deleteComanda(id);
            setComenzi((prev) => prev.filter((c) => c.id !== id));
        } catch (err) {
            setError(err.message);
        }
    }

    const active = comenzi.filter((c) => c.inPreparare).length;

    return (
        <div className={styles.grid}>
            <section className="panel">
                <h2>Adaugă comandă</h2>
                <ComandaForm categorii={categorii} onSubmit={handleAdd} />
            </section>
            <section className="panel">
                <h2>Comenzile mele</h2>
                <p className={styles.summary}>
                    {comenzi.length} comenzi, dintre care {active} în preparare
                </p>
                {loading && (
                    <p className="info" data-testid="loading">
                        Se încarcă...
                    </p>
                )}
                {error && (
                    <p className="error" data-testid="error">
                        {error}
                    </p>
                )}
                {!loading && (
                    <ComandaList comenzi={comenzi} onToggle={handleToggle} onDelete={handleDelete} />
                )}
            </section>
        </div>
    );
}