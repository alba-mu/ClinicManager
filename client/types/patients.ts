export interface Patient {
  username: string;
  name: string;
  birthdate: string;
  dni: string;
  email?: string | null;
  phone?: string | null;
}

export interface PatientProfile {
  username: string;
  name: string;
  birthdate: string;
  dni: string | null;
  email: string | null;
  phone: string | null;
}

export interface ApiPatient {
  username: string;
  name: string;
  birthdate?: string;
  birthDate?: string;
  dni: string;
  email?: string | null;
  phone?: string | null;
}

export interface PatientValidationInput {
  username: string;
  name: string;
  birthdate: string;
  dni: string;
  email?: string | null;
  phone?: string | null;
}
