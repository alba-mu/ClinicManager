/**
 * @file PatientInfo.tsx
 * @description Protected page that lets the current patient update their personal data.
 */
import { useState, useEffect } from "react";
import { authFetcher } from "../../utils/auth";
import { updatePatient, validatePatientData } from "../../utils/patients";
import type { PatientProfile } from "../../types/patients";
import type { User as UserProfile } from "../../types/user";

/**
 * Renders the current patient's profile edit form.
 *
 * @returns {JSX.Element} The patient profile page layout.
 */
export default function PatientInfo() {
    const [formData, setFormData] = useState<PatientProfile | null>(null);
    const [originalData, setOriginalData] = useState<PatientProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    /**
     * Loads session details and the current patient's profile.
     *
     * @returns {Promise<void>} A promise that resolves when data is loaded.
     */
    useEffect(() => {
        const loadSessionAndData = async () => {
            try {
                const user = await authFetcher<UserProfile>("/api/users/me");
                const patient = await authFetcher<PatientProfile>(`/api/patients/${user.username}`);

                setFormData(patient);
                setOriginalData(patient);
            } catch (err: any) {
                setError("No s'han pogut carregar les teves dades.");
            } finally {
                setLoading(false);
            }
        };
        loadSessionAndData();
    }, []);

    /**
     * Updates the form state when an input changes.
     *
     * @param {React.ChangeEvent<HTMLInputElement>} e - The input change event.
     * @returns {void}
     */
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!formData) return;
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setSuccess(false);
    };

    /**
     * Resets the form to the original profile values.
     *
     * @returns {void}
     */
    const handleReset = () => {
        if (originalData) {
            setFormData(originalData);
            setError(null);
            setSuccess(false);
        }
    };

    /**
     * Submits updated patient data to the API.
     *
     * @param {React.FormEvent} e - The form submission event.
     * @returns {Promise<void>} A promise that resolves when saving finishes.
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData) return;

        setSaving(true);
        setError(null);

        try {
            const validatedData = validatePatientData({
                ...formData,
                dni: formData.dni || ""
            });

            await updatePatient(validatedData);

            setSuccess(true);
            window.scrollTo(0, 0);
        } catch (err: any) {
            setError(err.message);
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
        <div className="container-lg mt-5 mb-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-10 col-lg-9 col-xl-8">
                    <div className="card shadow-md border-0" style={{ borderRadius: '15px', overflow: 'hidden' }}>

                        <div className="card-header py-4 text-center text-white" style={{ background: 'var(--nav-gradient)' }}>
                            <i className="bi bi-person-circle fs-1 mb-2"></i>
                            <h3 className="fw-bold mb-0">Les Meves Dades</h3>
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
                                <div className="row g-3">
                                    <div className="col-12 col-md-6">
                                        <label className="form-label fw-bold text-secondary small">
                                            NOM COMPLET <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><i className="bi bi-person"></i></span>
                                            <input type="text" name="name" className="form-control border-start-0" value={formData?.name || ""} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    <div className="col-12 col-md-6">
                                        <label className="form-label fw-bold text-secondary small">
                                            DATA DE NAIXEMENT <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><i className="bi bi-calendar3"></i></span>
                                            <input type="date" name="birthdate" className="form-control border-start-0" value={formData?.birthdate || ""} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    <div className="col-12 col-md-6">
                                        <label className="form-label fw-bold text-secondary small">
                                            DNI <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><i className="bi bi-credit-card"></i></span>
                                            <input type="text" name="dni" className="form-control border-start-0" value={formData?.dni || ""} onChange={handleChange} />
                                        </div>
                                    </div>

                                    <div className="col-12 col-md-6">
                                        <label className="form-label fw-bold text-secondary small">TELÈFON</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><i className="bi bi-telephone"></i></span>
                                            <input type="tel" name="phone" className="form-control border-start-0" value={formData?.phone || ""} onChange={handleChange} />
                                        </div>
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label fw-bold text-secondary small">
                                            CORREU ELECTRÒNIC <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><i className="bi bi-envelope"></i></span>
                                            <input type="email" name="email" className="form-control border-start-0" value={formData?.email || ""} onChange={handleChange} />
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-3 mt-3">
                                    <p className="text-muted small italic">
                                        <span className="text-danger">*</span> Camps obligatoris
                                    </p>
                                </div>

                                <div className="row g-2 mt-2">
                                    <div className="col-md-8">
                                        <button type="submit" className="btn btn-palette-primary py-2 shadow-sm w-100" disabled={saving}>
                                            {saving ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-save me-2"></i>}
                                            Actualitzar dades
                                        </button>
                                    </div>
                                    <div className="col-md-4">
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary py-2 w-100"
                                            onClick={handleReset}
                                            disabled={saving}
                                        >
                                            <i className="bi bi-arrow-counterclockwise me-1"></i>
                                            Desfer
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}