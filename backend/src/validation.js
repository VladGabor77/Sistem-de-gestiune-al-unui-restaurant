export const CATEGORII = ["fel-principal", "desert", "bautura"];
const TITLU_MAX = 100;

export function valideazaComanda(body, { partial = false } = {}) {
    const erori = [];
    const date = {};

    if (!partial || body.titlu !== undefined) {
        if (typeof body.titlu !== "string" || body.titlu.trim() === "") {
            erori.push("titlu este obligatoriu");
        } else if (body.titlu.trim().length > TITLU_MAX) {
            erori.push(`titlu are maximum ${TITLU_MAX} de caractere`);
        } else {
            date.titlu = body.titlu.trim();
        }
    }

    if (!partial || body.eticheta !== undefined) {
        const eticheta = body.eticheta ?? "fel-principal";
        if (!CATEGORII.includes(eticheta)) {
            erori.push(`eticheta trebuie să fie una din: ${CATEGORII.join(", ")}`);
        } else {
            date.eticheta = eticheta;
        }
    }

    if (body.inPreparare !== undefined) {
        if (typeof body.inPreparare !== "boolean") {
            erori.push("inPreparare trebuie să fie true sau false");
        } else {
            date.inPreparare = body.inPreparare;
        }
    } else if (!partial) {
        date.inPreparare = true;
    }

    if (!partial || body.categorie_id !== undefined) {
        const c = body.categorie_id ?? null;
        if (c !== null && (!Number.isInteger(c) || c <= 0)) {
            erori.push("categorie_id trebuie să fie un id valid sau null");
        } else {
            date.categorie_id = c;
        }
    }

    return { erori, date };
}

export function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}