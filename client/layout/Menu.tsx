/**
 * File: layout/Menu.tsx
 * Description: Top navigation bar that shows brand, navigation links and
 * authentication actions (login/logout). Uses token presence to toggle
 * authenticated UI.
 */
import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import clinicLogo from "../assets/clinic-logo.svg";
import { getToken, removeToken, authFetcher } from "../utils/auth";

interface UserData {
  username: string;
  role: string;
}

export default function Menu() {
  const [loggedIn, setLoggedIn] = useState(!!getToken());
  const [user, setUser] = useState<UserData | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const fetchUserRole = () => {
    if (getToken()) {
      authFetcher<UserData>("/api/users/me")
        .then(setUser)
        .catch(() => setUser(null));
    }
  };
  
  useEffect(() => {
    if (loggedIn) fetchUserRole();

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, [loggedIn]);

  const handleLogout = () => {
    setShowDropdown(false);
    removeToken();
    setLoggedIn(false);
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm sticky-top" style={{ background: 'var(--nav-gradient)' }}>
      <div className="container">
        {/* 1. BRAND/LOGO (Izquierda) */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src={clinicLogo} alt="Logo" height="32" />
          <span className="fw-bold tracking-tight">CLINIC<span className="fw-light">MANAGER</span></span>
        </Link>

        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* 2. LINKS PRINCIPALES (Se mantienen a la izquierda tras el logo) */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink end to="/" className="nav-link px-3">Inici</NavLink>
            </li>
            
            {user?.role === "patient" && (
              <li className="nav-item">
                <NavLink to="/me" className="nav-link px-3">Les Meves Dades</NavLink>
              </li>
            )}

            {(user?.role === "doctor" || user?.role === "admin") && (
              <li className="nav-item">
                <NavLink to="/patients" className="nav-link px-3">Gestió Pacients</NavLink>
              </li>
            )}

            <li className="nav-item">
              <NavLink to="/about" className="nav-link px-3">Sobre nosaltres</NavLink>
            </li>
          </ul>

          {/* 3. BLOQUE DE USUARIO (Extremo derecho) */}
          <div className="d-flex align-items-center gap-3 ms-auto">
            {loggedIn ? (
              <>
                <div className="position-relative" ref={dropdownRef}>
                  <div 
                    className="d-flex align-items-center gap-2 text-white" 
                    onClick={() => setShowDropdown(!showDropdown)}
                    style={{ cursor: 'pointer', userSelect: 'none' }}
                  >
                    <span className="small d-none d-sm-inline opacity-90">{user?.username}</span>
                    <div className="bg-white rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '35px', height: '35px' }}>
                      <i className="bi bi-person-fill text-primary fs-5"></i>
                    </div>
                  </div>

                  {/* Dropdown Card Refinado */}
                  {showDropdown && (
                    <div className="position-absolute end-0 mt-2 bg-white rounded shadow-lg border-0 overflow-hidden" style={{ minWidth: '200px', zIndex: 1100 }}>
                      <div className="bg-light p-3 border-bottom">
                        <p className="mb-0 fw-bold text-dark small">{user?.username}</p>
                        <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill mt-1" style={{ fontSize: '0.65rem' }}>
                          {user?.role?.toUpperCase()}
                        </span>
                      </div>
                      <Link 
                        to="/user" 
                        className="dropdown-item d-flex align-items-center gap-3 py-2 px-3"
                        onClick={() => setShowDropdown(false)}
                      >
                        <i className="bi bi-person-circle text-secondary fs-5"></i>
                        <span>El meu Perfil</span>
                      </Link>
                    </div>
                  )}
                </div>

                <button 
                  className="btn btn-outline-light btn-sm px-3 rounded-pill fw-bold border-2" 
                  onClick={handleLogout}
                  style={{ fontSize: '0.8rem' }}
                >
                  SORTIR
                </button>
              </>
            ) : (
              <NavLink to="/login" className="btn btn-light btn-sm px-4 fw-bold rounded-pill text-primary shadow-sm">
                ACCEDIR
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}