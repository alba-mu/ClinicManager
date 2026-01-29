/**
 * File: layout/Menu.tsx
 * Description: Top navigation bar that shows brand, navigation links and
 * authentication actions (login/logout). Uses token presence to toggle
 * authenticated UI.
 */
import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import clinicLogo from "../assets/clinic-logo.svg";
import { getToken, removeToken } from "../utils/auth";

export default function Menu() {
  const [loggedIn, setLoggedIn] = useState(!!getToken()); // initialize from existing token
  const navigate = useNavigate();

  // Listen to storage events to detect token changes from other tabs
  useEffect(() => {
    const handleStorageChange = () => setLoggedIn(!!getToken());
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    removeToken();
    setLoggedIn(false);
    navigate("/login"); // redirect to login
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm sticky-top" role="navigation">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-3" to="/">
          <img src={clinicLogo} alt="Clinic logo" height="38" className="d-inline-block align-top" />
          <span className="fw-bold tracking-tight">CLINIC<span className="fw-light">MANAGER</span></span>
        </Link>

        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <NavLink end to="/" className={({ isActive }) => `nav-link px-3${isActive ? ' active' : ''}`}>Inici</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className={({ isActive }) => `nav-link px-3${isActive ? ' active' : ''}`}>Sobre nosaltres</NavLink>
            </li>

            {loggedIn ? (
              <>
                <li className="nav-item">
                  <NavLink to="/user" className={({ isActive }) => `nav-link px-3${isActive ? ' active' : ''}`}>El meu perfil</NavLink>
                </li>
                <li className="nav-item ms-lg-3">
                  <button className="btn btn-palette-accent btn-sm shadow-sm" onClick={handleLogout} aria-label="Tancar sessió">
                    Tancar sessió
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item ms-lg-3">
                <NavLink to="/login" className="btn btn-palette-primary btn-sm shadow-sm">
                  Iniciar sessió
                </NavLink>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}