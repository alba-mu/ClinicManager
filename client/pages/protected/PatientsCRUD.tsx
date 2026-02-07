import { useEffect, useMemo, useState } from "react";
import PatientForm from "../../components/PatientForm";
import PatientList from "../../components/PatientList";
import FilterInput from "../../components/FilterInput";
import { authFetcher } from "../../utils/auth";
import type { Patient } from "../../types/patient";

interface ApiPatient {
    username: string;
    name: string;
    birthdate?: string;
    birthDate?: string;
    dni: string;
    email?: string | null;
    phone?: string | null;
}

const normalizePatient = (patient: ApiPatient): Patient => ({
    username: patient.username,
    name: patient.name,
    birthdate: patient.birthdate ?? patient.birthDate ?? "",
    dni: patient.dni,
    email: patient.email ?? null,
    phone: patient.phone ?? null,
});

export default function PatientsCRUD() {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
    const [filter, setFilter] = useState("");
    const [visibleCount, setVisibleCount] = useState(10);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [role, setRole] = useState<string | null>(null);

    const loadPatients = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await authFetcher<ApiPatient[]>("/api/patients");
            setPatients(data.map(normalizePatient));
        } catch (err: any) {
            setError(err.message || "No s'han pogut carregar els pacients.");
        } finally {
            setLoading(false);
        }
    };

    const loadRole = async () => {
        try {
            const data = await authFetcher<{ role: string }>("/api/users/me");
            setRole(data.role);
        } catch {
            setRole(null);
        }
    };

    useEffect(() => {
        loadPatients();
        loadRole();
    }, []);

    useEffect(() => {
        setVisibleCount(10);
    }, [filter]);

    const filteredPatients = useMemo(() => {
        const query = filter.trim().toLowerCase();
        if (!query) return patients;
        return patients.filter((p) =>
            [p.name, p.username, p.dni, p.email ?? ""].some((value) =>
                value.toLowerCase().includes(query)
            )
        );
    }, [patients, filter]);

    const savePatient = async (patient: Patient) => {
        setSaving(true);
        setError(null);
        setSuccess(null);

        try {
            if (editingPatient) {
                const payload = {
                    name: patient.name.trim(),
                    birthDate: patient.birthdate,
                    dni: patient.dni.trim(),
                    email: patient.email?.trim() || null,
                    phone: patient.phone?.trim() || null,
                };

                const updated = await authFetcher<ApiPatient>(
                    `/api/patients/${patient.username}`,
                    {
                        method: "PATCH",
                        body: JSON.stringify(payload),
                    }
                );

                const normalized = normalizePatient(updated);
                setPatients((prev) =>
                    prev.map((p) => (p.username === normalized.username ? normalized : p))
                );
                setEditingPatient(null);
                setSuccess("Pacient actualitzat correctament.");
            } else {
                const payload = {
                    username: patient.username.trim(),
                    name: patient.name.trim(),
                    birthDate: patient.birthdate,
                    dni: patient.dni.trim(),
                    email: patient.email?.trim() || null,
                    phone: patient.phone?.trim() || null,
                };

                const created = await authFetcher<ApiPatient>("/api/patients", {
                    method: "POST",
                    body: JSON.stringify(payload),
                });

                setPatients((prev) => [...prev, normalizePatient(created)]);
                setSuccess("Pacient creat correctament.");
            }
        } catch (err: any) {
            setError(err.message || "No s'han pogut desar les dades.");
        } finally {
            setSaving(false);
        }
    };

    const deletePatient = async (username: string) => {
        if (!window.confirm("Vols esborrar aquest pacient?")) return;

        setError(null);
        setSuccess(null);
        try {
            await authFetcher(`/api/patients/${username}`, { method: "DELETE" });
            setPatients((prev) => prev.filter((p) => p.username !== username));
            if (editingPatient?.username === username) setEditingPatient(null);
            setSuccess("Pacient eliminat correctament.");
        } catch (err: any) {
            setError(err.message || "No s'ha pogut eliminar el pacient.");
        }
    };

    return (
        <div className="container-lg mt-5 mb-5">
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 mb-4">
                <div>
                    <h1 className="fw-bold mb-1">Gestió de pacients</h1>
                    <p className="text-secondary mb-0">
                        CRUD complet per a professionals. Només doctors i administradors.
                    </p>
                </div>
                <button className="btn btn-outline-secondary" onClick={loadPatients} disabled={loading}>
                    <i className="bi bi-arrow-clockwise me-2"></i>
                    Actualitzar llista
                </button>
            </div>

            {error && <div className="alert alert-danger shadow-sm">{error}</div>}
            {success && <div className="alert alert-success shadow-sm">{success}</div>}

            <div className="card p-4 mb-4 shadow-sm border-0">
                <h4 className="fw-bold mb-3">
                    {editingPatient ? "Editar pacient" : "Crear pacient"}
                </h4>
                <PatientForm
                    onSave={savePatient}
                    editingPatient={editingPatient}
                    onCancel={() => setEditingPatient(null)}
                    saving={saving}
                />
            </div>

            <FilterInput value={filter} onChange={setFilter} />

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status"></div>
                    <p className="text-secondary mt-2">Carregant pacients...</p>
                </div>
            ) : (
                <>
                    <PatientList
                        patients={filteredPatients.slice(0, visibleCount)}
                        onEdit={setEditingPatient}
                        onDelete={deletePatient}
                        canDelete={role === "admin"}
                    />

                    {visibleCount < filteredPatients.length && (
                        <div className="text-center mt-4">
                            <button
                                className="btn btn-palette-primary"
                                onClick={() => setVisibleCount((v) => v + 10)}
                            >
                                Carregar més
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}