import { useState, useEffect } from "react";
import { getToken, authFetcher } from "../../utils/auth";

interface UserToken {
  username: string;
  role: string;
}

export default function UserInfo() {
  const [token] = useState<string | null>(getToken());
  const [user, setUser] = useState<UserToken | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      authFetcher<UserToken>("/api/users/me")
        .then(setUser)
        .catch(err => setError(err.message));
    }
  }, [token]);

  if (!token) {
    return (
      <div className="container mt-5">
        <div className="alert border-0 shadow-sm text-white" style={{ backgroundColor: 'var(--blue-slate)' }} role="alert">
          <span className="me-2">⛔</span>
          <div>Sessió no iniciada. Si us plau, accedeix al sistema.</div>
        </div>
      </div>
    );
  }

  if (error) return <div className="container mt-5 alert alert-danger">{error}</div>;
  
  if (!user) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-info" style={{ color: 'var(--blue-slate)' }} role="status">
          <span className="visually-hidden">Carregant...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm border-0 overflow-hidden">
            {/* Capçalera - Usant Blue Slate (--blue-slate) */}
            <div className="card-header border-0 py-4 text-center" style={{ backgroundColor: 'var(--blue-slate)', color: 'white' }}>
              <div 
                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 shadow-sm" 
                style={{ 
                  width: '80px', 
                  height: '80px', 
                  fontSize: '2rem', 
                  backgroundColor: 'var(--light-cyan)', 
                  color: 'var(--blue-slate)',
                  fontWeight: 'bold'
                }}
              >
                {user.username.charAt(0).toUpperCase()}
              </div>
              <h3 className="card-title mb-0" style={{ letterSpacing: '0.5px' }}>{user.username}</h3>
              <span 
                className="badge mt-2 text-uppercase fw-normal" 
                style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'var(--light-cyan)' }}
              >
                {user.role}
              </span>
            </div>

            <div className="card-body p-4 bg-white">
              <h6 className="text-uppercase fw-bold mb-4" style={{ color: 'var(--cool-steel)', fontSize: '0.85rem' }}>
                Detalls del Perfil
              </h6>
              
              <div className="mb-4">
                <div className="row align-items-center mb-3">
                  <div className="col-4 fw-bold" style={{ color: 'var(--blue-slate)' }}>Nom d'usuari</div>
                  <div className="col-8 text-dark">{user.username}</div>
                </div>
                <div className="row align-items-center mb-3">
                  <div className="col-4 fw-bold" style={{ color: 'var(--blue-slate)' }}>Rol del sistema</div>
                  <div className="col-8">{user.role}</div>
                </div>
              </div>

              {/* Secció Tècnica - Accordion Style */}
              <div className="mt-4 pt-3 border-top" style={{ borderColor: 'var(--light-blue) !important' }}>
                <details className="technical-details">
                  <summary className="small fw-bold cursor-pointer mb-2" style={{ color: 'var(--cool-steel)', cursor: 'pointer' }}>
                    Informació de seguretat (JWT Token)
                  </summary>
                  <div className="mt-2 p-3 rounded border-1 border-dark">
                    <code className="small text-break" style={{ color: 'var(--blue-slate)', fontSize: '0.7rem' }}>
                      {token}
                    </code>
                  </div>
                </details>
              </div>
            </div>

            {/* Footer amb botó estil propi de la teva paleta */}
            <div className="card-footer bg-white border-0 text-center pb-4">
               <button className="btn btn-palette-secondary btn-sm px-4">
                  Tancar sessió
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}