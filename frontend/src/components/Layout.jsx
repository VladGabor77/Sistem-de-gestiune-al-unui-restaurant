import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./Layout.module.css";

function navClass({ isActive }) {
    return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <>
            <header className={styles.header}>
                <div className={styles.inner}>
                    <Link to="/" style={{ textDecoration: "none" }}>
                        <span className="brand-logo-red">Byte & Bite</span>
                    </Link>
                    <nav className={styles.nav} data-testid="nav">
                        {user && (
                            <NavLink to="/" end className={navClass}>Comenzi</NavLink>
                        )}
                        <NavLink to="/despre" className={navClass}>Despre</NavLink>
                        {user ? (
                            <>
                                <span className={styles.user}>{user.nume}</span>
                                <button className="btn-danger" onClick={handleLogout} data-testid="logout" style={{ padding: "6px 14px", fontSize: "0.85rem" }}>
                                    Ieșire
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/login" className={navClass}>Autentificare</NavLink>
                                <NavLink to="/register" className={navClass}>Cont nou</NavLink>
                            </>
                        )}
                    </nav>
                </div>
            </header>
            <main className={styles.main}>
                <Outlet />
            </main>
            <footer className={styles.footer}>Proiect Tehnologii Web</footer>
        </>
    );
}