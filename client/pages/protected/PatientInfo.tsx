/**
 * File: pages/protected/PatientInfo.tsx
 * Description: Formulario que edita los datos del paciente actualmente logueado.
 */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authFetcher } from "../../utils/auth";

interface UserProfile {
  username: string;
  role: string;
}

interface PatientData {
  username: string;
  name: string;
  birthdate: string;
  email: string | null;
  phone: string | null;
}

export default function PatientInfo() {
  const navigate = useNavigate();

  // Estados
  const [formData, setFormData] = useState<PatientData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
  const loadSessionAndData = async () => {
    try {
      const user = await authFetcher<UserProfile>("/api/users/me");
      const patient = await authFetcher<PatientData>(`/api/patients/${user.username}`);
      
      
      console.log("Datos del paciente cargados:", patient);
      
      setFormData(patient);
    } catch (err: any) {
      setError("No s'han pogut carregar les teves dades.");
    } finally {
      setLoading(false);
    }
  };

  loadSessionAndData();
}, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!formData) return;
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;

    setSaving(true);
    setError(null);

    try {
      await authFetcher(`/api/patients/${formData.username}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: formData.name,
          birthDate: formData.birthdate,
          email: formData.email || null,
          phone: formData.phone || null,
        }),
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || "Error al actualitzar les dades.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="text-center mt-5">
      <div className="spinner-border text-primary" role="status"></div>
      <p className="mt-2 text-secondary">Carregant el teu historial...</p>
    </div>
  );

  if (error && !formData) return (
    <div className="container mt-5"><div className="alert alert-danger shadow-sm">{error}</div></div>
  );

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-md border-0" style={{ borderRadius: '15px', overflow: 'hidden' }}>
            
            <div className="card-header py-4 text-center text-white" style={{ background: 'var(--nav-gradient)' }}>
              <i className="bi bi-person-circle fs-1 mb-2"></i>
              <h3 className="fw-bold mb-0">El meu Historial</h3>
              <p className="small opacity-75 mb-0">Gestiona les teves dades personals</p>
            </div>

            <div className="card-body p-4 bg-white">
              {error && <div className="alert alert-danger border-0 shadow-sm mb-4">{error}</div>}
              {success && (
                <div className="alert alert-success border-0 shadow-sm mb-4 d-flex align-items-center">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  Dades actualitzades correctament!
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold text-secondary small">NOM COMPLET</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-person"></i></span>
                    <input type="text" name="name" className="form-control border-start-0" value={formData?.name || ""} onChange={handleChange} required />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold text-secondary small">DATA DE NAIXEMENT</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-calendar3"></i></span>
                    <input type="date" name="birthdate" className="form-control border-start-0" value={formData?.birthdate || ""} onChange={handleChange} required />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold text-secondary small">CORREU ELECTRÒNIC</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-envelope"></i></span>
                    <input type="email" name="email" className="form-control border-start-0" value={formData?.email || ""} onChange={handleChange} />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold text-secondary small">TELÈFON</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-telephone"></i></span>
                    <input type="tel" name="phone" className="form-control border-start-0" value={formData?.phone || ""} onChange={handleChange} />
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-palette-primary py-2 shadow-sm" disabled={saving}>
                    {saving ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-save me-2"></i>}
                    Actualitzar dades
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}