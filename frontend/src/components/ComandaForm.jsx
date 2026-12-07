import { useState } from "react";
import { CATEGORII } from "../constants.js";
import styles from "./ComandaForm.module.css";

const TITLU_MAX = 100;
const GOL = { titlu: "", eticheta: "fel-principal", categorie_id: null, inPreparare: true };

export default function ComandaForm({
    categorii = [],
    initial = GOL,
    onSubmit,
    submitLabel = "Adaugă",
    resetDupaSalvare = true,
    arataStatus = false,
}) {
    const [titlu, setTitlu] = useState(initial.titlu);
    const [eticheta, setEticheta] = useState(initial.eticheta);
    const [categorieId, setCategorieId] = useState(initial.categorie_id);
    const [inPreparare, setInPreparare] = useState(initial.inPreparare);
    const [eroare, setEroare] = useState("");
    const [trimite, setTrimite] = useState(false);

    function valideaza() {
        const t = titlu.trim();
        if (t === "") return "Titlul este obligatoriu.";
        if (t.length > TITLU_MAX) return `Titlul are maximum ${TITLU_MAX} de caractere.`;
        return "";
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const mesaj = valideaza();
        if (mesaj) {
            setEroare(mesaj);
            return;
        }
        setEroare("");
        setTrimite(true);
        try {
            await onSubmit({
                titlu: titlu.trim(),
                eticheta,
                categorie_id: categorieId,
                inPreparare,
            });
            if (resetDupaSalvare) {
                setTitlu(GOL.titlu);
                setEticheta(GOL.eticheta);
                setCategorieId(GOL.categorie_id);
                setInPreparare(GOL.inPreparare);
            }
        } catch (err) {
            setEroare(err.message);
        } finally {
            setTrimite(false);
        }
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
            <label>
                Titlu
                <input
                    type="text"
                    value={titlu}
                    onChange={(e) => setTitlu(e.target.value)}
                    placeholder="Ex: Pizza Margherita"
                    maxLength={TITLU_MAX}
                    aria-invalid={Boolean(eroare)}
                    data-testid="form-title"
                />
            </label>
            <label>
                Tip preparat
                <select
                    value={eticheta}
                    onChange={(e) => setEticheta(e.target.value)}
                    data-testid="form-prioritate"
                >
                    {CATEGORII.map((p) => (
                        <option key={p.value} value={p.value}>
                            {p.label}
                        </option>
                    ))}
                </select>
            </label>
            <label>
                Categorie
                <select
                    value={categorieId ?? ""}
                    onChange={(e) =>
                        setCategorieId(e.target.value === "" ? null : Number(e.target.value))
                    }
                    data-testid="form-categorie_id"
                >
                    <option value="">Fără categorie</option>
                    {categorii.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.nume}
                        </option>
                    ))}
                </select>
            </label>
            {arataStatus && (
                <label className={styles.checkbox}>
                    <input
                        type="checkbox"
                        checked={inPreparare}
                        onChange={(e) => setInPreparare(e.target.checked)}
                        data-testid="form-gata"
                    />
                    În preparare
                </label>
            )}
            {eroare && (
                <p className="error" data-testid="form-error">
                    {eroare}
                </p>
            )}
            <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
                {trimite ? "Se salvează..." : submitLabel}
            </button>
        </form>
    );
}