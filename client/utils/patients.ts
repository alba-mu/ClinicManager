import { authFetcher } from "./auth";
import type { ApiPatient, Patient, PatientValidationInput } from "../types/patients";

const normalizePatient = (patient: ApiPatient): Patient => ({
  username: patient.username,
  name: patient.name,
  birthdate: patient.birthdate ?? patient.birthDate ?? "",
  dni: patient.dni,
  email: patient.email ?? null,
  phone: patient.phone ?? null,
});

export const listPatients = async (): Promise<Patient[]> => {
  const data = await authFetcher<ApiPatient[]>("/api/patients");
  return data.map(normalizePatient);
};

export const createPatient = async (patient: Patient): Promise<Patient> => {
  const payload = {
    ...patient,
    birthDate: patient.birthdate // Enviamos como espera el modelo de Python
  };
  const created = await authFetcher<ApiPatient>("/api/patients", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return normalizePatient(created);
};

export const updatePatient = async (patient: Patient): Promise<Patient> => {
  // En un PATCH no solemos enviar el username porque está en la URL
  const { username, ...updateData } = patient;
  const payload = {
    ...updateData,
    birthDate: patient.birthdate
  };

  const updated = await authFetcher<ApiPatient>(`/api/patients/${username}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  return normalizePatient(updated);
};

export const deletePatient = async (username: string): Promise<void> => {
  await authFetcher(`/api/patients/${username}`, { method: "DELETE" });
};


/**
 * Lógica de validación centralizada
 */
export const validatePatientData = (data: PatientValidationInput): Patient => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+[1-9]\d{0,2}\d{9}$/;
  const nameRegex = /^[a-zA-ZÀ-ÿ\s]{3,}$/;

  const cleanDNI = data.dni.trim().toUpperCase();
  const cleanPhone = data.phone ? data.phone.replace(/\s+/g, "") : "";

  // 1. Validaciones de presencia
  if (!data.name.trim()) throw new Error("El nom és obligatori.");
  if (!data.birthdate) throw new Error("La data de naixement és obligatòria.");
  if (!cleanDNI) throw new Error("El DNI és obligatori.");
  if (!data.email?.trim()) throw new Error("El correu electrònic és obligatori.");

  // 2. Validación DNI
  if (!isValidDNI(cleanDNI)) {
    throw new Error("El DNI no és vàlid: la lletra no correspon o el format és incorrecte.");
  }

  // 3. Validación Nombre
  if (!nameRegex.test(data.name.trim())) {
    throw new Error("El nom ha de tenir mínim 3 lletres.");
  }

  // 4. Validación Email
  if (data.email && !emailRegex.test(data.email.trim())) {
    throw new Error("El format del correu electrònic no és correcte.");
  }

  // 5. Validación Teléfono (opcional pero con formato si existe)
  if (cleanPhone && !phoneRegex.test(cleanPhone)) {
    throw new Error("El telèfon ha d'incloure prefix (ex: +34600000000).");
  }

  // 6. Validación Fecha
  if (new Date(data.birthdate) > new Date()) {
    throw new Error("La data de naixement no pot ser futura.");
  }

  // Retornamos los datos ya limpios para ser enviados al API
  return {
    ...data,
    dni: cleanDNI,
    phone: cleanPhone || null,
    name: data.name.trim(),
    email: data.email.trim()
  };
};

/**
 * Función interna para el algoritmo del DNI
 */
function isValidDNI(dni: string): boolean {
  const letters = "TRWAGMYFPDXBNJZSQVHLCKE";
  const match = dni.toUpperCase().match(/^(\d{8})([A-Z])$/);
  if (!match) return false;

  const number = parseInt(match[1], 10);
  const letter = match[2];
  return letter === letters[number % 23];
}