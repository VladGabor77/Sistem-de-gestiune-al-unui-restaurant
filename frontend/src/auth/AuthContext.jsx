import { createContext, useContext, useEffect, useState } from "react";
import { login as loginApi, register as registerApi, fetchMe, setToken, getToken, setUnauthorizedHandler } from "../api.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setUnauthorizedHandler(() => {
            setToken(null);
            setUser(null);
        });

        const token = getToken();
        if (token) {
            fetchMe()
                .then((data) => setUser(data.user))
                .catch(() => setToken(null))
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    async function login(email, parola) {
        const data = await loginApi(email, parola);
        setToken(data.token);
        setUser(data.user);
        return data;
    }

    async function register(nume, email, parola) {
        const data = await registerApi(nume, email, parola);
        setToken(data.token);
        setUser(data.user);
        return data;
    }

    function logout() {
        setToken(null);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}