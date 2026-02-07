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
      <div className="text-center text-secondary py-4">
        No s'han trobat pacients amb aquest filtre.
      </div>
    );
  }

  return (
    <div className="row mt-3">
      {patients.map((p) => (
        <div className="col-12 col-lg-6 mb-3" key={p.username}>
          <div className="card p-3 shadow-sm d-flex flex-column flex-sm-row justify-content-between gap-3">
            <div>
              <strong className="d-block">{p.name}</strong>
              <div className="text-secondary small">Usuari: {p.username}</div>
              <div className="text-secondary small">DNI: {p.dni}</div>
              <div className="text-secondary small">Naixement: {p.birthdate}</div>
              {p.email && <div className="text-secondary small">{p.email}</div>}
              {p.phone && <div className="text-secondary small">Tel: {p.phone}</div>}
            </div>
            <div className="d-flex gap-2 align-self-start align-self-sm-center">
              <button className="btn btn-outline-primary btn-sm" onClick={() => onEdit(p)}>
                Editar
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => onDelete(p.username)}
                disabled={!canDelete}
                title={canDelete ? "Esborrar pacient" : "Només administradors"}
              >
                Esborrar
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
