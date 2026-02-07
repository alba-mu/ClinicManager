/**
 * @file PatientList.tsx
 * @description Patient list component with edit and delete actions.
 */

import type { Patient } from "../types/patients";

/**
 * Props for the patient list component.
 */
interface Props {
  patients: Patient[];
  onEdit: (p: Patient) => void;
  onDelete: (patient: Patient) => void;
  canDelete: boolean;
}

/**
 * Renders a responsive list of patient cards.
 *
 * @param {Props} props - Component props.
 * @param {Patient[]} props.patients - Patients to display.
 * @param {(p: Patient) => void} props.onEdit - Callback for editing a patient.
 * @param {(patient: Patient) => void} props.onDelete - Callback for deleting a patient.
 * @param {boolean} props.canDelete - Whether the delete action is enabled.
 * @returns {JSX.Element} The patient list layout.
 */
export default function PatientList({ patients, onEdit, onDelete, canDelete }: Props) {
  if (patients.length === 0) {
    return (
      <div className="text-center py-5 border rounded-3 bg-white shadow-sm mt-3">
        <i className="bi bi-person-exclamation fs-1 text-muted opacity-50"></i>
        <p className="text-secondary mt-2 mb-0">No s'han trobat pacients.</p>
      </div>
    );
  }

  return (
    <div className="row mt-3 g-3">
      {patients.map((p) => (
        <div className="col-12 col-xl-6" key={p.username}>
          <div className="card h-100 border-0 shadow-sm feature-card p-3">
            <div className="d-flex align-items-start gap-3">
              <div className="d-none d-sm-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                style={{ width: '50px', height: '50px', backgroundColor: 'var(--primary)', color: 'var(--white)', fontWeight: 'bold' }}>
                {p.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-grow-1">
                <h5 className="mb-0 fw-bold" style={{ color: 'var(--text-main)' }}>{p.name}</h5>
                <span className="badge bg-light text-secondary border fw-normal mb-2">@{p.username}</span>
                <div className="row g-2 small text-secondary">
                  <div className="col-12 col-sm-6">
                    <div><i className="bi bi-card-text me-2"></i><strong>DNI:</strong> {p.dni}</div>
                    <div><i className="bi bi-calendar3 me-2"></i><strong>Naixement:</strong> {p.birthdate}</div>
                  </div>
                  <div className="col-12 col-sm-6">
                    {p.email && <div className="text-truncate"><i className="bi bi-envelope me-2"></i>{p.email}</div>}
                    {p.phone && <div><i className="bi bi-telephone me-2"></i>{p.phone}</div>}
                  </div>
                </div>
              </div>
              <div className="d-flex flex-column gap-2">
                <button className="btn btn-palette-primary btn-sm px-3" onClick={() => onEdit(p)}>
                  <i className="bi bi-pencil"></i>
                </button>
                <button
                  className={`btn btn-sm px-3 ${canDelete ? 'btn-outline-danger' : 'btn-light text-muted opacity-50'}`}
                  onClick={() => canDelete && onDelete(p)}
                  disabled={!canDelete}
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