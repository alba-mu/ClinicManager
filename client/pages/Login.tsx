/**
 * @file Login.tsx
 * @description Login page with authentication flow and password visibility toggle.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setToken } from "../utils/auth";

/**
 * Renders the login screen and handles authentication submission.
 *
 * @returns {JSX.Element} The login page layout.
 */
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  /**
   * Submits the login form and stores the access token on success.
   *
   * @param {React.FormEvent} e - The form submission event.
   * @returns {Promise<void>} A promise that resolves when the request completes.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new URLSearchParams();
      formData.append("username", username);
      formData.append("password", password);

      const res = await fetch("/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData,
      });

      if (!res.ok) throw new Error("Usuari o contrasenya incorrectes");

      const data = await res.json();
      setToken(data.access_token);
      window.dispatchEvent(new Event("storage"));
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error en connectar amb el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
      <div className="card shadow-lg border-0 overflow-hidden" style={{ maxWidth: '420px', width: '100%', borderRadius: '15px' }}>

        <div style={{ height: '6px', background: 'var(--nav-gradient)' }}></div>

        <div className="card-body p-5">
          <div className="text-center mb-4">
            <div className="mb-3 d-inline-block p-3 rounded-circle shadow-sm" style={{ backgroundColor: '#f8f9fa' }}>
              <i className="bi bi-shield-lock-fill fs-1" style={{ color: 'var(--primary)' }}></i>
            </div>
            <h2 className="fw-bold mb-1" style={{ color: 'var(--text-main)' }}>Benvingut</h2>
            <p className="text-secondary small">Gestió Hospitalària Professional</p>
          </div>

          <form onSubmit={handleSubmit} className="needs-validation">
            <div className="mb-3">
              <label className="form-label small fw-semibold text-secondary">Usuari</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-person text-secondary"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 ps-0 bg-light"
                  placeholder="Ex.: alba_admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  style={{ fontSize: '0.95rem' }}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold text-secondary">Contrasenya</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-key text-secondary"></i>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control border-start-0 border-end-0 ps-0 bg-light"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{ fontSize: '0.95rem' }}
                />
                <button
                  className="btn btn-light border border-start-0 text-secondary"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`bi bi-eye${showPassword ? '-slash' : ''}`}></i>
                </button>
              </div>
            </div>

            {error && (
              <div className="alert alert-danger border-0 py-2 small d-flex align-items-center mb-4" role="alert">
                <i className="bi bi-exclamation-circle-fill me-2"></i>
                <div>{error}</div>
              </div>
            )}

            <button
              className="btn btn-palette-primary w-100 py-2 shadow-sm fw-bold d-flex align-items-center justify-content-center"
              type="submit"
              disabled={loading}
              style={{ borderRadius: '8px', transition: 'all 0.2s' }}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Autenticant...
                </>
              ) : (
                <>
                  Accedir al panell
                  <i className="bi bi-arrow-right-short ms-2 fs-5"></i>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="card-footer bg-light border-0 py-3 text-center">
          <p className="mb-0 small text-muted">
            <i className="bi bi-info-circle me-1"></i>
            Accés restringit a personal autoritzat
          </p>
        </div>
      </div>
    </div>
  );
}