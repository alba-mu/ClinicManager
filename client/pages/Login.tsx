/**
 * File: Login.tsx
 * Description: Login page that submits credentials to obtain an access token.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setToken } from "../utils/auth";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
      navigate("/user");
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error en connectar amb el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '70vh' }}>
      <div className="card shadow-sm border-0 p-4" style={{ maxWidth: '400px', width: '100%', borderRadius: '12px' }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold" style={{ color: 'var(--blue-slate)' }}>Benvingut</h2>
          <p className="text-muted small">Accedeix al panell de Clinic Manager</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label small fw-bold">Usuari</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ex.: alba_admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label small fw-bold">Contrasenya</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="alert alert-danger py-2 small" role="alert">
              {error}
            </div>
          )}

          <button
            className="btn btn-palette-primary w-100 mt-2 py-2"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Iniciando...
              </>
            ) : "Accedir"}
          </button>
        </form>
      </div>
    </div>
  );
}