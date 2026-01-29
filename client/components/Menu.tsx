import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getToken, removeToken } from "../utils/auth";

export default function Menu() {
  const [loggedIn, setLoggedIn] = useState(!!getToken()); // inicialitza amb el token existent
  const navigate = useNavigate();

  // Comprova cada vegada que el token canvia
  useEffect(() => {
    const handleStorageChange = () => setLoggedIn(!!getToken());
    window.addEventListener("storage", handleStorageChange); // permet detectar canvis globals
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    removeToken();
    setLoggedIn(false);
    navigate("/login"); // redirigeix al login
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm sticky-top" style={{ backgroundColor: "var(--nav-bg)" }}>
      <div className="container">
        {/* Navbar Brand */}
        <Link className="navbar-brand" to="/">
          Clinic Manager
        </Link>

        {/* Botó per a mòbils (Toggle) */}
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

        {/* Contingut col·lapsable */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link px-3" to="/">Inici</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3" to="/about">Sobre nosaltres</Link>
            </li>
            {loggedIn && (
              <li className="nav-item">
                <Link className="nav-link px-3" to="/user">El meu perfil</Link>
              </li>
            )}
          </ul>

          <ul className="navbar-nav ms-auto">
            {!loggedIn && (
              <li className="nav-item">
                <Link className="nav-link px-3" to="/login">Iniciar sessió</Link>
              </li>
            )}
            {loggedIn && (
              <li className="nav-item">
                <button
                  className="nav-link px-3 btn btn-link"
                  onClick={handleLogout}
                  style={{ verticalAlign: 'middle' }}
                >
                  Tancar sessió
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}