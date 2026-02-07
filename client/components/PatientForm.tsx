/**
 * @file PatientForm.tsx
 * @description Patient form component for creating and editing records.
 */

import { useEffect, useState } from "react";
import type { Patient } from "../types/patients";
import { validatePatientData } from "../utils/patients";

/**
 * Props for the patient form component.
 */
interface Props {
    onSave: (patient: Patient) => void;
    editingPatient: Patient | null;
    onCancel: () => void;
    saving?: boolean;
}

/**
 * Empty form template for initializing and resetting the form.
 */
const emptyForm: Patient = {
    username: "",
    name: "",
    birthdate: "",
    dni: "",
    email: "",
    phone: "",
};

/**
 * Renders the patient create/edit form.
 *
 * @param {Props} props - Component props.
 * @param {(patient: Patient) => void} props.onSave - Callback for saving a patient.
 * @param {Patient | null} props.editingPatient - Patient being edited, if any.
 * @param {() => void} props.onCancel - Callback for canceling edits.
 * @param {boolean} [props.saving] - Whether a save operation is in progress.
 * @returns {JSX.Element} The patient form layout.
 */
export default function PatientForm({ onSave, editingPatient, onCancel, saving }: Props) {
    const [form, setForm] = useState<Patient>(emptyForm);
    const [localError, setLocalError] = useState<string | null>(null);

    /**
     * Syncs the form with the editing patient and clears validation errors.
     *
     * @returns {void}
     */
    useEffect(() => {
        setForm(editingPatient || emptyForm);
        setLocalError(null);
    }, [editingPatient]);

    /**
     * Updates form state on input changes.
     *
     * @param {React.ChangeEvent<HTMLInputElement>} e - The input change event.
     * @returns {void}
     */
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (localError) setLocalError(null);
    };

    /**
     * Validates and submits the form data.
     *
     * @param {React.FormEvent} e - The form submission event.
     * @returns {void}
     */
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const validated = validatePatientData(form);
            onSave(validated);
        } catch (err: any) {
            setLocalError(err.message);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="row g-3">
            {localError && (
                <div className="col-12">
                    <div className="alert alert-danger d-flex align-items-center py-2 shadow-sm border-0 mb-0">
                        <i className="bi bi-exclamation-triangle-fill me-2"></i>
                        <small>{localError}</small>
                    </div>
                </div>
            )}

            <div className="col-12 col-md-4">
                <label className="form-label fw-bold text-secondary small text-uppercase">
                    Usuari <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted">
                        <i className="bi bi-person-badge"></i>
                    </span>
                    <input
                        className="form-control border-start-0 ps-2"
                        name="username"
                        placeholder="jdoe88"
                        value={form.username}
                        onChange={handleChange}
                        disabled={!!editingPatient}
                        required
                    />
                </div>
            </div>

            <div className="col-12 col-md-4">
                <label className="form-label fw-bold text-secondary small text-uppercase">
                    Nom Complet <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted">
                        <i className="bi bi-person"></i>
                    </span>
                    <input
                        className="form-control border-start-0 ps-2"
                        name="name"
                        placeholder="Nom i cognoms"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div className="col-12 col-md-4">
                <label className="form-label fw-bold text-secondary small text-uppercase">
                    Data Naixement <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted">
                        <i className="bi bi-calendar-event"></i>
                    </span>
                    <input
                        className="form-control border-start-0 ps-2"
                        type="date"
                        name="birthdate"
                        value={form.birthdate}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div className="col-12 col-md-4">
                <label className="form-label fw-bold text-secondary small text-uppercase">
                    DNI <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted">
                        <i className="bi bi-card-text"></i>
                    </span>
                    <input
                        className="form-control border-start-0 ps-2"
                        name="dni"
                        placeholder="12345678X"
                        value={form.dni}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div className="col-12 col-md-4">
                <label className="form-label fw-bold text-secondary small text-uppercase">Telèfon</label>
                <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted">
                        <i className="bi bi-telephone"></i>
                    </span>
                    <input
                        className="form-control border-start-0 ps-2"
                        name="phone"
                        placeholder="+34600112233"
                        value={form.phone || ""}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="col-12 col-md-4">
                <label className="form-label fw-bold text-secondary small text-uppercase">Correu Electrònic</label>
                <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted">
                        <i className="bi bi-envelope"></i>
                    </span>
                    <input
                        className="form-control border-start-0 ps-2"
                        type="email"
                        name="email"
                        placeholder="exemple@clinic.com"
                        value={form.email || ""}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="col-12">
                <p className="text-muted small">
                    <span className="text-danger fw-bold">*</span> Els camps marcats són obligatoris.
                </p>
            </div>

            <div className="col-12 d-flex gap-2 mt-0">
                <button type="submit" className="btn btn-palette-primary px-4 shadow-sm" disabled={saving}>
                    {saving ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Desant...
                        </>
                    ) : (
                        <>
                            <i className={`bi ${editingPatient ? 'bi-check-lg' : 'bi-plus-lg'} me-2`}></i>
                            {editingPatient ? "Actualitzar Pacient" : "Registrar Pacient"}
                        </>
                    )}
                </button>
                <button
                    type="button"
                    className="btn btn-outline-secondary px-4"
                    onClick={() => { setForm(emptyForm); onCancel(); }}
                    disabled={saving}
                >
                    {editingPatient ? "Cancel·lar" : "Netejar"}
                </button>
            </div>
        </form>
    );
}
