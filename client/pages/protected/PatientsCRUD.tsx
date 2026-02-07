import { useEffect, useMemo, useState } from "react";
import PatientForm from "../../components/PatientForm";
import PatientList from "../../components/PatientList";
import FilterInput from "../../components/FilterInput";
import { authFetcher } from "../../utils/auth";
import { createPatient, deletePatient as deletePatientApi, listPatients, updatePatient } from "../../utils/patients";
import type { Patient } from "../../types/patients";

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
    const [sortBy, setSortBy] = useState("name");
    const [isAsc, setIsAsc] = useState(true);

    const loadPatients = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await listPatients();
            setPatients(data);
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

    const savePatient = async (patientData: Patient) => {
        setSaving(true);
        setError(null);
        try {
            if (editingPatient) {
                const updated = await updatePatient(patientData);
                setPatients(prev => prev.map(p => p.username === updated.username ? updated : p));
                setSuccess(`Pacient ${updated.name} actualitzat.`);
                setEditingPatient(null);
            } else {
                const created = await createPatient(patientData);
                setPatients(prev => [created, ...prev]); // Añadir al principio
                setSuccess(`Pacient ${created.name} creat correctament.`);
            }
            // Importante: El formulario se limpia vía props en PatientForm
        } catch (err: any) {
            setError(err.message || "Error al desar el pacient.");
        } finally {
            setSaving(false);
            // Limpiar mensaje de éxito tras 3 segundos
            setTimeout(() => setSuccess(null), 3000);
        }
    };

    const deletePatient = async (username: string) => {
        if (!window.confirm("Vols esborrar aquest pacient?")) return;

        setError(null);
        setSuccess(null);
        try {
            await deletePatientApi(username);
            setPatients((prev) => prev.filter((p) => p.username !== username));
            if (editingPatient?.username === username) setEditingPatient(null);
            setSuccess("Pacient eliminat correctament.");
        } catch (err: any) {
            setError(err.message || "No s'ha pogut eliminar el pacient.");
        }
    };

    const processedPatients = useMemo(() => {
        // 1. Filtrar
        const query = filter.trim().toLowerCase();
        let result = query
            ? patients.filter(p => [p.name, p.username, p.dni].some(v => v.toLowerCase().includes(query)))
            : [...patients];

        // 2. Ordenar
        return result.sort((a, b) => {
            const valA = (a[sortBy as keyof Patient] || "").toString().toLowerCase();
            const valB = (b[sortBy as keyof Patient] || "").toString().toLowerCase();

            if (valA < valB) return isAsc ? -1 : 1;
            if (valA > valB) return isAsc ? 1 : -1;
            return 0;
        });
    }, [patients, filter, sortBy, isAsc]);

    return (
        <div className="container-lg mt-5 mb-5 px-4">
            {/* HEADER DE LA SECCIÓN */}
            <div className="row align-items-center mb-5 g-4">
                <div className="col-12 col-md-8">
                    <div className="d-flex align-items-center gap-3 mb-2">
                        <div className="p-2 rounded-3" style={{ backgroundColor: 'var(--accent)', opacity: 0.8 }}>
                            <i className="bi bi-people-fill text-white fs-3"></i>
                        </div>
                        <h1 className="fw-bold m-0" style={{ color: 'var(--text-main)' }}>Gestió de pacients</h1>
                    </div>
                    <p className="text-secondary mb-0">
                        Benvingut al panell de control professional. Aquí podeu gestionar les fitxes mèdiques i el registre de pacients.
                    </p>
                    <div className="d-flex gap-3 mt-2">
                        <span className="badge bg-white border fw-normal" style={{ color: 'var(--primary)' }}>
                            <i className="bi bi-shield-check me-1"></i> Rol: {role}
                        </span>
                        <span className="badge bg-white border fw-normal" style={{ color: 'var(--text-secondary)' }}>
                            <i className="bi bi-info-circle me-1"></i>
                            {role === "admin" ? "Permisos d'esborrat actius" : "Només lectura d'esborrat"}
                        </span>
                    </div>
                </div>
                <div className="col-12 col-md-4 text-md-end">
                    <button
                        className="btn btn-white border shadow-sm"
                        style={{ transition: 'all 0.3s ease' }}
                        onClick={loadPatients}
                        disabled={loading}
                    >
                        <i className={`bi bi-arrow-clockwise me-2 ${loading ? 'spin' : ''}`} style={{ color: 'var(--primary)' }}></i>
                        Actualitzar dades
                    </button>
                </div>
            </div>

            {/* SECCIÓN FORMULARIO CON ALERTAS INTEGRADAS */}
            <div className="card mb-5 border-0 shadow-sm overflow-hidden" style={{ borderRadius: '12px' }}>
                <div className={`card-header border-0 py-3 text-white`}
                    style={{ background: editingPatient ? 'var(--nav-gradient)' : 'var(--primary)' }}>
                    <h5 className="mb-0 fw-bold">
                        <i className={`bi ${editingPatient ? 'bi-pencil-square' : 'bi-person-plus'} me-2`}></i>
                        {editingPatient ? `Editant dades de: ${editingPatient.name}` : "Registrar nou pacient"}
                    </h5>
                </div>

                <div className="card-body p-4 bg-white">
                    {/* MENSAJES DE FEEDBACK DENTRO DE LA CARD */}
                    {error && (
                        <div className="alert alert-danger border-0 shadow-sm mb-4 fade show d-flex align-items-center">
                            <i className="bi bi-exclamation-octagon-fill me-2 fs-5"></i>
                            <div>{error}</div>
                        </div>
                    )}
                    {success && (
                        <div className="alert border-0 shadow-sm mb-4 fade show text-white d-flex align-items-center"
                            style={{ backgroundColor: 'var(--accent)' }}>
                            <i className="bi bi-check-circle-fill me-2 fs-5"></i>
                            <div>{success}</div>
                        </div>
                    )}

                    <PatientForm
                        onSave={savePatient}
                        editingPatient={editingPatient}
                        onCancel={() => setEditingPatient(null)}
                        saving={saving}
                    />
                </div>
            </div>

            <hr className="my-5 opacity-10" />

            {/* SECCIÓN LISTADO */}
            <div className="d-flex align-items-center justify-content-between mb-2">
                <h4 className="fw-bold m-0" style={{ color: 'var(--text-main)' }}>Directori de pacients</h4>
                <span className="badge rounded-pill" style={{ backgroundColor: 'var(--accent)', color: 'var(--text-main)' }}>
                    {processedPatients.length} pacients trobats
                </span>
            </div>

            <FilterInput
                filterValue={filter}
                onFilterChange={setFilter}
                sortValue={sortBy}
                onSortChange={setSortBy}
                isAsc={isAsc}
                onToggleDir={() => setIsAsc(!isAsc)}
            />

            {loading ? (
                <div className="text-center py-5 my-5">
                    <div className="spinner-grow" style={{ width: '3rem', height: '3rem', color: 'var(--primary)' }} role="status"></div>
                    <p className="text-secondary mt-3 fw-medium">Sincronitzant dades mèdiques...</p>
                </div>
            ) : (
                <>
                    <div className="mt-4">
                        <PatientList
                            patients={processedPatients.slice(0, visibleCount)}
                            onEdit={setEditingPatient}
                            onDelete={deletePatient}
                            canDelete={role === "admin"}
                        />
                    </div>

                    {visibleCount < processedPatients.length && (
                        <div className="text-center mt-5">
                            <button
                                className="btn btn-palette-primary px-5 py-2 rounded-pill shadow-sm"
                                onClick={() => setVisibleCount((v) => v + 12)}
                            >
                                Veure més pacients
                                <i className="bi bi-chevron-down ms-2"></i>
                            </button>
                            <p className="small mt-2" style={{ color: 'var(--text-secondary)' }}>
                                Mostrant {Math.min(visibleCount, processedPatients.length)} de {processedPatients.length}
                            </p>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}