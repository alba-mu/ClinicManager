/**
 * @file patients.ts
 * @description Patient API helpers and validation utilities.
 */

import { authFetcher } from "./auth";
import type { ApiPatient, Patient, PatientValidationInput } from "../types/patients";

/**
 * Normalizes API patient payloads into the client model.
 *
 * @param {ApiPatient} patient - The raw patient payload from the API.
 * @returns {Patient} The normalized patient model.
 */
const normalizePatient = (patient: ApiPatient): Patient => ({
  username: patient.username,
  name: patient.name,
  birthdate: patient.birthdate ?? patient.birthDate ?? "",
  dni: patient.dni,
  email: patient.email ?? null,
  phone: patient.phone ?? null,
});

/**
 * Retrieves all patients from the API.
 *
 * @returns {Promise<Patient[]>} A promise that resolves to a list of patients.
 */
export const listPatients = async (): Promise<Patient[]> => {
  const data = await authFetcher<ApiPatient[]>("/api/patients");
  return data.map(normalizePatient);
};

/**
 * Creates a new patient through the API.
 *
 * @param {Patient} patient - The patient data to create.
 * @returns {Promise<Patient>} A promise that resolves to the created patient.
 */
export const createPatient = async (patient: Patient): Promise<Patient> => {
  const payload = {
    ...patient,
    birthDate: patient.birthdate
  };
  const created = await authFetcher<ApiPatient>("/api/patients", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return normalizePatient(created);
};

/**
 * Updates a patient through the API.
 *
 * @param {Patient} patient - The patient data to update.
 * @returns {Promise<Patient>} A promise that resolves to the updated patient.
 */
export const updatePatient = async (patient: Patient): Promise<Patient> => {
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

/**
 * Deletes a patient by username.
 *
 * @param {string} username - The patient username.
 * @returns {Promise<void>} A promise that resolves when deletion completes.
 */
export const deletePatient = async (username: string): Promise<void> => {
  await authFetcher(`/api/patients/${username}`, { method: "DELETE" });
};


/**
 * Validates and normalizes patient input.
 *
 * @param {PatientValidationInput} data - Raw patient input from the UI.
 * @returns {Patient} The sanitized patient model ready for API usage.
 */
export const validatePatientData = (data: PatientValidationInput): Patient => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+[1-9]\d{0,2}\d{9}$/;
  const nameRegex = /^[a-zA-ZÀ-ÿ\s]{3,}$/;

  const cleanDNI = data.dni.trim().toUpperCase();
  const cleanPhone = data.phone ? data.phone.replace(/\s+/g, "") : "";

  if (!data.name.trim()) throw new Error("El nom és obligatori.");
  if (!data.birthdate) throw new Error("La data de naixement és obligatòria.");
  if (!cleanDNI) throw new Error("El DNI és obligatori.");
  if (!data.email?.trim()) throw new Error("El correu electrònic és obligatori.");

  if (!isValidDNI(cleanDNI)) {
    throw new Error("El DNI no és vàlid: la lletra no correspon o el format és incorrecte.");
  }

  if (!nameRegex.test(data.name.trim())) {
    throw new Error("El nom ha de tenir mínim 3 lletres.");
  }

  if (data.email && !emailRegex.test(data.email.trim())) {
    throw new Error("El format del correu electrònic no és correcte.");
  }

  if (cleanPhone && !phoneRegex.test(cleanPhone)) {
    throw new Error("El telèfon ha d'incloure prefix (ex: +34600000000).");
  }

  if (new Date(data.birthdate) > new Date()) {
    throw new Error("La data de naixement no pot ser futura.");
  }

  return {
    ...data,
    dni: cleanDNI,
    phone: cleanPhone || null,
    name: data.name.trim(),
    email: data.email.trim()
  };
};

/**
 * Validates the Spanish DNI control letter.
 *
 * @param {string} dni - The DNI value to validate.
 * @returns {boolean} Whether the DNI is valid.
 */
function isValidDNI(dni: string): boolean {
  const letters = "TRWAGMYFPDXBNJZSQVHLCKE";
  const match = dni.toUpperCase().match(/^(\d{8})([A-Z])$/);
  if (!match) return false;

  const number = parseInt(match[1], 10);
  const letter = match[2];
  return letter === letters[number % 23];
}