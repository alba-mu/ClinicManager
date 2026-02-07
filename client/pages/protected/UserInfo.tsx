/**
 * @file UserInfo.tsx
 * @description Protected profile page that loads the current user and displays
 * account details.
 */
import { useState, useEffect } from "react";
import { getToken, authFetcher, removeToken } from "../../utils/auth";
import { useNavigate } from "react-router-dom";
import type { User as UserToken } from "../../types/user";

/**
 * Renders the authenticated user profile page.
 *
 * @returns {JSX.Element} The profile page layout.
 */
export default function UserInfo() {
  const [token] = useState<string | null>(getToken());
  const [user, setUser] = useState<UserToken | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  /**
   * Loads the current user when a token is available.
   *
   * @returns {void}
   */
  useEffect(() => {
    if (token) {
      authFetcher<UserToken>("/api/users/me")
        .then(setUser)
        .catch(err => setError(err.message));
    }
  }, [token]);

  /**
   * Clears the token and redirects to the login route.
   *
   * @returns {void}
   */
  const handleLogout = () => {
    removeToken();
    window.dispatchEvent(new Event("storage"));
    navigate("/login");
  };

  if (!token) {
    return (
      <div className="container mt-5">
        <div className="alert border-0 shadow-sm text-white d-flex align-items-center"
          style={{ backgroundColor: 'var(--primary)' }} role="alert">
          <i className="bi bi-person-x-fill me-2"></i>
          Sessió no iniciada. Si us plau, accedeix al sistema.
        </div>
      </div>
    );
  }

  if (error) return (
    <div className="container mt-5">
      <div className="alert alert-danger border-0 shadow-sm">{error}</div>
    </div>
  );

  if (!user) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border" style={{ color: 'var(--primary)' }} role="status">
          <span className="visually-hidden">Carregant...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-md border-0 overflow-hidden mb-5" style={{ borderRadius: '15px' }}>

            <div className="card-header border-0 py-5 text-center"
              style={{ background: 'var(--nav-gradient)', color: 'var(--white)' }}>
              <div
                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 shadow-sm"
                style={{
                  width: '80px',
                  height: '80px',
                  fontSize: '2rem',
                  backgroundColor: 'var(--bg-light)',
                  color: 'var(--primary)',
                  fontWeight: 'bold'
                }}
              >
                {user.username.charAt(0).toUpperCase()}
              </div>
              <h3 className="card-title mb-0 fw-bold">{user.username}</h3>
              <span
                className="badge mt-2 text-uppercase fw-bold"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--text-main)' }}
              >
                {user.role}
              </span>
            </div>

            <div className="card-body p-4" style={{ backgroundColor: 'var(--white)' }}>
              <h6 className="text-uppercase fw-bold mb-4" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', letterSpacing: '1px' }}>
                Detalls del Perfil
              </h6>

              <div className="mb-4">
                <div className="row align-items-center mb-3">
                  <div className="col-4 fw-bold" style={{ color: 'var(--primary)' }}>Usuari</div>
                  <div className="col-8" style={{ color: 'var(--text-main)' }}>{user.username}</div>
                </div>
                <div className="row align-items-center mb-3">
                  <div className="col-4 fw-bold" style={{ color: 'var(--primary)' }}>Rol</div>
                  <div className="col-8" style={{ color: 'var(--text-main)' }}>{user.role}</div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-top" style={{ borderColor: 'var(--bg-light)' }}>
                <details>
                  <summary className="small fw-bold mb-2" style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    Token de seguretat (JWT)
                  </summary>
                  <div className="mt-2 p-3 rounded" style={{ backgroundColor: 'var(--bg-light)', border: '1px solid #eee' }}>
                    <code className="small text-break" style={{ color: 'var(--primary)', fontSize: '0.7rem' }}>
                      {token}
                    </code>
                  </div>
                </details>
              </div>
            </div>

            <div className="card-footer border-0 text-center pb-4" style={{ backgroundColor: 'var(--white)' }}>
              <button
                className="btn w-100 py-2 fw-bold"
                onClick={handleLogout}
                style={{ backgroundColor: 'var(--accent)', color: 'var(--text-main)', border: 'none' }}
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                Tancar sessió
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}