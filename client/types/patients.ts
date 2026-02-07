/**
 * @file patients.ts
 * @description Patient type definitions for API and UI layers.
 */

/**
 * Patient model used throughout the client.
 */
export interface Patient {
  username: string;
  name: string;
  birthdate: string;
  dni: string;
  email?: string | null;
  phone?: string | null;
}

/**
 * Patient profile data as displayed to users.
 */
export interface PatientProfile {
  username: string;
  name: string;
  birthdate: string;
  dni: string | null;
  email: string | null;
  phone: string | null;
}

/**
 * Patient payload as returned by the API.
 */
export interface ApiPatient {
  username: string;
  name: string;
  birthdate?: string;
  birthDate?: string;
  dni: string;
  email?: string | null;
  phone?: string | null;
}

/**
 * Input shape used for patient validation.
 */
export interface PatientValidationInput {
  username: string;
  name: string;
  birthdate: string;
  dni: string;
  email?: string | null;
  phone?: string | null;
}
