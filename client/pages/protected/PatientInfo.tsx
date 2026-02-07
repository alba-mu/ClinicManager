/**
 * File: pages/protected/PatientInfo.tsx
 * Description: Formulario que edita los datos del paciente actualmente logueado.
 */
import { useState, useEffect } from "react";
import { authFetcher } from "../../utils/auth";

interface UserProfile {
    username: string;
    role: string;
}

interface PatientData {
    username: string;
    name: string;
    birthdate: string;
    dni: string | null;
    email: string | null;
    phone: string | null;
}

export default function PatientInfo() {

    // Estados
    const [formData, setFormData] = useState<PatientData | null>(null);
    const [originalData, setOriginalData] = useState<PatientData | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    /**
     * Valida un DNI español (8 números y letra de control)
     */
    const validateDNI = (dni: string): boolean => {
        const letters = "TRWAGMYFPDXBNJZSQVHLCKE";
        const match = dni.toUpperCase().match(/^(\d{8})([A-Z])$/);

        if (!match) return false;

        const number = parseInt(match[1], 10);
        const letter = match[2];
        const expectedLetter = letters[number % 23];

        return letter === expectedLetter;
    };

    useEffect(() => {
        const loadSessionAndData = async () => {
            try {
                const user = await authFetcher<UserProfile>("/api/users/me");
                const patient = await authFetcher<PatientData>(`/api/patients/${user.username}`);

                setFormData(patient);
                setOriginalData(patient); // Guardamos la copia de seguridad aquí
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

    const handleReset = () => {
        if (originalData) {
            setFormData(originalData);
            setError(null);
            setSuccess(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData) return;

        setSaving(true);
        setError(null);
        setSuccess(false);

        // 2. Definición de Expresiones Regulares
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const phoneRegex = /^\+[1-9]\d{0,2}\d{9}$/;
        const nameRegex = /^[a-zA-ZÀ-ÿ\s]{3,}$/;

        // Limpieza de datos
        const cleanPhone = formData.phone ? formData.phone.replace(/\s+/g, "") : "";
        const cleanDNI = formData.dni ? formData.dni.trim().toUpperCase() : "";

        try {
            // Validaciones básicas de presencia
            if (!formData.name.trim()) throw new Error("El nom és obligatori.");
            if (!formData.birthdate) throw new Error("La data de naixement és obligatòria.");
            if (!cleanDNI) throw new Error("El DNI és obligatori.");
            if (!formData.email) throw new Error("El correu electrònic és obligatori.");

            // Validación de DNI
            if (!validateDNI(cleanDNI)) {
                throw new Error("El DNI no és vàlid: la lletra no correspon al número o el format és incorrecte.");
            }

            // Validación de Nombre
            if (!nameRegex.test(formData.name.trim())) {
                throw new Error("El nom no és vàlid: mínim 3 caràcters i només admet lletres.");
            }

            // Validación de Email
            if (formData.email && !emailRegex.test(formData.email)) {
                throw new Error("El format del correu electrònic no és correcte.");
            }

            // Validación de Teléfono
            if (cleanPhone && !phoneRegex.test(cleanPhone)) {
                throw new Error("El número de telèfon no és vàlid.");
            }

            // Validación de Fecha
            if (new Date(formData.birthdate) > new Date()) {
                throw new Error("La data de naixement no pot ser futura.");
            }

            // 4. Si todo es correcto, realizar la llamada
            await authFetcher(`/api/patients/${formData.username}`, {
                method: "PATCH",
                body: JSON.stringify({
                    name: formData.name.trim(),
                    birthDate: formData.birthdate,
                    dni: cleanDNI, // Enviamos el DNI limpio y en mayúsculas
                    email: formData.email?.trim() || null,
                    phone: cleanPhone || null,
                }),
            });

            setSuccess(true);
            window.scrollTo(0, 0);
            setTimeout(() => setSuccess(false), 4000);

        } catch (err: any) {
            setError(err.message || "Error en actualitzar les dades.");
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
                                    {/* Nom Complet */}
                                    <div className="col-12 col-md-6">
                                        <label className="form-label fw-bold text-secondary small">
                                            NOM COMPLET <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><i className="bi bi-person"></i></span>
                                            <input type="text" name="name" className="form-control border-start-0" value={formData?.name || ""} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    {/* Data de Naixement */}
                                    <div className="col-12 col-md-6">
                                        <label className="form-label fw-bold text-secondary small">
                                            DATA DE NAIXEMENT <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><i className="bi bi-calendar3"></i></span>
                                            <input type="date" name="birthdate" className="form-control border-start-0" value={formData?.birthdate || ""} onChange={handleChange} required />
                                        </div>
                                    </div>

                                    {/* DNI */}
                                    <div className="col-12 col-md-6">
                                        <label className="form-label fw-bold text-secondary small">
                                            DNI <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><i className="bi bi-credit-card"></i></span>
                                            <input type="text" name="dni" className="form-control border-start-0" value={formData?.dni || ""} onChange={handleChange} />
                                        </div>
                                    </div>

                                    {/* Telèfon */}
                                    <div className="col-12 col-md-6">
                                        <label className="form-label fw-bold text-secondary small">TELÈFON</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><i className="bi bi-telephone"></i></span>
                                            <input type="tel" name="phone" className="form-control border-start-0" value={formData?.phone || ""} onChange={handleChange} />
                                        </div>
                                    </div>

                                    {/* Correu Electrònic */}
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

                                {/* Nota de camps obligatoris */}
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