/**
 * ------------------------------------------------------------
 * Fitxer: Navbar.tsx
 * ------------------------------------------------------------
 * Descripció:
 * Component React que implementa una barra de navegació
 * responsive utilitzant Bootstrap i React Router.
 *
 * Funcionalitat:
 * - Permet navegar entre les diferents pàgines de l'aplicació
 *   sense recarregar la pàgina (SPA).
 * - Inclou un botó de menú per a dispositius mòbils.
 *
 * Autor/a: Alba Muñoz
 * Data: 13/01/2026
 * ------------------------------------------------------------
 */
import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
    return (
        <nav 
            className="navbar navbar-expand-lg navbar-dark shadow-sm sticky-top"
            style={{ backgroundColor: "var(--jet-black)" }}>
            <div className="container">
                {/* Button for mobile */}
                <button 
                    className="navbar-toggler border-0" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav" 
                    aria-expanded="false" 
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Links */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link className="nav-link px-3" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link px-3" to="/about">About</Link>
                        </li>
                    </ul>
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link className="nav-link px-3" to="/login">Login</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}