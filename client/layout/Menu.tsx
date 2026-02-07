/**
 * @file Menu.tsx
 * @description Top navigation bar with brand, routes, and authentication actions.
 */
import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import clinicLogo from "../assets/clinic-logo.svg";
import { getToken, removeToken, authFetcher } from "../utils/auth";
import type { User as UserData } from "../types/user";

/**
 * Renders the main navigation menu.
 *
 * @returns {JSX.Element} The navigation bar component.
 */
export default function Menu() {
  const [loggedIn, setLoggedIn] = useState(!!getToken());
  const [user, setUser] = useState<UserData | null>(null);
  const navigate = useNavigate();

  /**
   * Fetches the current user role when a token is available.
   *
   * @returns {void}
   */
  const fetchUserRole = () => {
    if (getToken()) {
      authFetcher<UserData>("/api/users/me")
        .then(setUser)
        .catch(() => setUser(null));
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    setLoggedIn(!!getToken());
    if (!!getToken()) fetchUserRole();

    /**
     * Updates menu state when the authentication token changes.
     *
     * @returns {void}
     */
    const handleStorageChange = () => {
      const isToken = !!getToken();
      setLoggedIn(isToken);
      if (isToken) fetchUserRole();
      else setUser(null);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  /**
   * Clears authentication data and redirects to the home route.
   *
   * @returns {void}
   */
  const handleLogout = () => {
    removeToken();
    setLoggedIn(false);
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-md navbar-dark shadow-sm sticky-top">
      <div className="container">
        <button className="navbar-toggler border-2 border-light order-1" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon text-light"></span>
        </button>

        <Link className="navbar-brand d-none d-lg-flex align-items-center gap-3 order-sm-2" to="/">
          <img src={clinicLogo} alt="Clinic logo" height="38" />
          <span className="fw-bold tracking-tight">CLINIC<span className="fw-light">MANAGER</span></span>
        </Link>

        <div className="order-md-3 order-2 ms-auto">
          {loggedIn ? (
            <div className="dropdown">
              <a 
                href="#" 
                className="nav-link no-underline d-flex align-items-center gap-2 dropdown-toggle px-2" 
                role="button" 
                data-bs-toggle="dropdown" 
                aria-expanded="false"
              >
                <span className="d-inline">{user?.username}</span>
                <div className="rounded-circle border border-2 border-light d-flex align-items-center justify-content-center shadow-sm" style={{ width: '35px', height: '35px' }}>
                  <i className="bi bi-person text-light fs-5"></i>
                </div>
                <i className="bi bi-chevron-down text-light"></i>
              </a>

              <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2">
                <li>
                  <Link className="dropdown-item d-flex align-items-center gap-2 py-2" to="/user">
                    <i className="bi bi-person-circle text-secondary"></i> Perfil
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item d-flex align-items-center gap-2 py-2 text-danger" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right"></i> Tancar sessió
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <NavLink to="/login" className="btn btn-palette-primary btn px-3 rounded">
              Iniciar sessió
            </NavLink>
          )}
        </div>

        <div className="collapse navbar-collapse order-4 order-sm-2" id="navbarNav">
          <ul className="navbar-nav me-auto align-items-start ms-lg-4">
            <li className="nav-item">
              <NavLink end to="/" className={({ isActive }) => `nav-link px-3${isActive ? ' active' : ''}`}>Inici</NavLink>
            </li>

            {user?.role === "patient" && (
              <li className="nav-item">
                <NavLink to="/me" className={({ isActive }) => `nav-link px-3${isActive ? ' active' : ''}`}>Les Meves Dades</NavLink>
              </li>
            )}

            {(user?.role === "doctor" || user?.role === "admin") && (
              <li className="nav-item">
                <NavLink to="/patients" className={({ isActive }) => `nav-link px-3${isActive ? ' active' : ''}`}>Gestió Pacients</NavLink>
              </li>
            )}

            <li className="nav-item">
              <NavLink to="/about" className={({ isActive }) => `nav-link px-3${isActive ? ' active' : ''}`}>Sobre nosaltres</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}