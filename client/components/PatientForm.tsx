import { useEffect, useState } from "react";
import type { Patient } from "../types/patients";
import { validatePatientData } from "../utils/patients";

interface Props {
  onSave: (patient: Patient) => void;
  editingPatient: Patient | null;
  onCancel: () => void;
  saving?: boolean;
}

const emptyForm: Patient = {
  username: "",
  name: "",
  birthdate: "",
  dni: "",
  email: "",
  phone: "",
};

export default function PatientForm({ onSave, editingPatient, onCancel, saving }: Props) {
  const [form, setForm] = useState<Patient>(emptyForm);

  useEffect(() => {
    setForm(editingPatient || emptyForm);
  }, [editingPatient]);

  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const validated = validatePatientData(form);
        onSave(validated); // Enviamos los datos ya limpios al componente padre
    } catch (err: any) {
        alert(err.message); // O usa un estado de error local
    }
};

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="row g-3">
      <div className="col-12 col-md-4">
        <label className="form-label fw-bold text-secondary small">USUARI</label>
        <input
          className="form-control"
          name="username"
          placeholder="Nom d'usuari"
          value={form.username}
          onChange={handleChange}
          disabled={!!editingPatient}
          required
        />
      </div>

      <div className="col-12 col-md-4">
        <label className="form-label fw-bold text-secondary small">NOM COMPLET</label>
        <input
          className="form-control"
          name="name"
          placeholder="Nom i cognoms"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-12 col-md-4">
        <label className="form-label fw-bold text-secondary small">DATA DE NAIXEMENT</label>
        <input
          className="form-control"
          type="date"
          name="birthdate"
          value={form.birthdate}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-12 col-md-4">
        <label className="form-label fw-bold text-secondary small">DNI</label>
        <input
          className="form-control"
          name="dni"
          placeholder="DNI"
          value={form.dni}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-12 col-md-4">
        <label className="form-label fw-bold text-secondary small">TELÈFON</label>
        <input
          className="form-control"
          name="phone"
          placeholder="Telèfon"
          value={form.phone || ""}
          onChange={handleChange}
        />
      </div>

      <div className="col-12 col-md-4">
        <label className="form-label fw-bold text-secondary small">CORREU ELECTRÒNIC</label>
        <input
          className="form-control"
          type="email"
          name="email"
          placeholder="Correu electrònic"
          value={form.email || ""}
          onChange={handleChange}
        />
      </div>

      

      <div className="col-12 d-flex gap-2">
        <button type="submit" className="btn btn-palette-primary px-4" disabled={saving}>
          {saving ? 'Desant...' : (editingPatient ? "Actualitzar" : "Registrar Pacient")}
        </button>
        <button type="button" className="btn btn-light border" onClick={() => { setForm(emptyForm); onCancel(); }}>
          Netejar
        </button>
      </div>
    </form>
  );
}
