export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const TOKEN_KEY = "byteandbite_token";

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
}

let onUnauthorized = () => { };
export function setUnauthorizedHandler(fn) {
    onUnauthorized = fn;
}

async function request(path, options = {}) {
    const token = getToken();
    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    });

    if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        if (res.status === 401 && token && !path.startsWith("/auth/")) {
            onUnauthorized();
        }
        throw new Error(body.error || `Eroare server: ${res.status}`);
    }

    return res.status === 204 ? null : res.json();
}

// Auth API
export function login(email, parola) {
    return request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, parola }),
    });
}

export function register(nume, email, parola) {
    return request("/auth/register", {
        method: "POST",
        body: JSON.stringify({ nume, email, parola }),
    });
}

export function fetchMe() {
    return request("/auth/me");
}

// Comenzi & Categorii API
export function fetchComenzi() {
    return request("/comenzi");
}

export function fetchComanda(id) {
    return request(`/comenzi/${id}`);
}

export function createComanda(comanda) {
    return request("/comenzi", {
        method: "POST",
        body: JSON.stringify(comanda),
    });
}

export function updateComanda(id, date) {
    return request(`/comenzi/${id}`, {
        method: "PATCH",
        body: JSON.stringify(date),
    });
}

export function deleteComanda(id) {
    return request(`/comenzi/${id}`, {
        method: "DELETE",
    });
}

export function fetchCategorii() {
    return request("/categorii");
}