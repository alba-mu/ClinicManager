import type { Patient } from "../types/patients";

interface Props {
  patients: Patient[];
  onEdit: (p: Patient) => void;
  onDelete: (username: string) => void;
  canDelete: boolean;
}

export default function PatientList({ patients, onEdit, onDelete, canDelete }: Props) {
  if (patients.length === 0) {
    return (
      <div className="text-center py-5 border rounded-3 bg-white shadow-sm mt-3">
        <i className="bi bi-person-exclamation fs-1 text-muted opacity-50"></i>
        <p className="text-secondary mt-2 mb-0">No s'han trobat pacients amb aquests criteris.</p>
      </div>
    );
  }

  return (
    <div className="row mt-3 g-3">
      {patients.map((p) => (
        <div className="col-12 col-xl-6" key={p.username}>
          <div className="card h-100 border-0 shadow-sm feature-card p-3">
            <div className="d-flex align-items-start gap-3">
              
              {/* Avatar con Inicial */}
              <div 
                className="d-none d-sm-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                style={{ 
                  width: '50px', 
                  height: '50px', 
                  backgroundColor: 'var(--primary)', 
                  color: 'var(--white)',
                  fontSize: '1.2rem',
                  fontWeight: 'bold'
                }}
              >
                {p.name.charAt(0).toUpperCase()}
              </div>

              {/* Información del Paciente */}
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="mb-0 fw-bold" style={{ color: 'var(--text-main)' }}>{p.name}</h5>
                    <span className="badge bg-light text-secondary border fw-normal mb-2">
                      @{p.username}
                    </span>
                  </div>
                </div>

                <div className="row g-2">
                  <div className="col-12 col-sm-6">
                    <div className="small text-secondary">
                      <i className="bi bi-card-text me-2 text-primary"></i>
                      <strong>DNI:</strong> {p.dni}
                    </div>
                    <div className="small text-secondary">
                      <i className="bi bi-calendar3 me-2 text-primary"></i>
                      <strong>Naixement:</strong> {p.birthdate}
                    </div>
                  </div>
                  <div className="col-12 col-sm-6">
                    {p.email && (
                      <div className="small text-truncate text-secondary" title={p.email}>
                        <i className="bi bi-envelope me-2 text-primary"></i>
                        {p.email}
                      </div>
                    )}
                    {p.phone && (
                      <div className="small text-secondary">
                        <i className="bi bi-telephone me-2 text-primary"></i>
                        {p.phone}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Acciones */}
              <div className="d-flex flex-column gap-2">
                <button 
                  className="btn btn-palette-primary btn-sm px-3" 
                  onClick={() => onEdit(p)}
                  title="Editar fitxa"
                >
                  <i className="bi bi-pencil"></i>
                </button>
                <button
                  className={`btn btn-sm px-3 ${canDelete ? 'btn-outline-danger' : 'btn-light text-muted opacity-50'}`}
                  onClick={() => canDelete && onDelete(p.username)}
                  disabled={!canDelete}
                  title={canDelete ? "Esborrar pacient" : "Accés restringit a administradors"}
                >
                  <i className={`bi ${canDelete ? 'bi-trash' : 'bi-lock'}`}></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}