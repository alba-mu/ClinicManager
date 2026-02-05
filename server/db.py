"""
db.py
-----
Database module for Clinic Manager.

This module handles the database connection pool, table creation,
role management, grants, and row-level security (RLS) policies. It
provides a lifespan context for FastAPI and initializes the database
with required tables, roles, policies, and test users.
"""

from contextlib import asynccontextmanager
from os import environ
from typing import AsyncIterator
import datetime

import asyncpg
from loguru import logger
from starlette.types import ASGIApp
from dotenv import load_dotenv
from users import hash_password

load_dotenv()

DATABASE_URL = environ.get("DATABASE_URL")
if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL is not set in environment variables.") 


@asynccontextmanager
async def lifespan(app: ASGIApp) -> AsyncIterator[None]:
    """
    Async context manager for FastAPI lifespan.

    Creates a connection pool, initializes the database, and ensures
    the pool is closed on shutdown.
    """
    app.state.pool = await asyncpg.create_pool(
        dsn=DATABASE_URL,
        min_size=1,
        max_size=10,
    )
    try:
        await init_db(app.state.pool)
        yield
    finally:
        if hasattr(app.state, "pool"):
            try:
                await app.state.pool.close()
                logger.info("Database pool closed successfully.")
            except Exception as e:
                logger.error(f"Error closing pool: {e}")


# ============================================================
#                     TABLE DEFINITIONS
# ============================================================

patients_table = """
CREATE TABLE IF NOT EXISTS patients (
    username VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    birthDate DATE NOT NULL,
    dni CHAR(9) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20)
);
"""

doctors_table = """
CREATE TABLE IF NOT EXISTS doctors (
    username VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    specialty VARCHAR(100)
);
"""

diagnosis_table = """
CREATE TABLE IF NOT EXISTS diagnosis (
    id_diagnosis SERIAL PRIMARY KEY,
    diagnosis_date DATE NOT NULL,
    icd VARCHAR(7),
    description TEXT,
    patient_id VARCHAR(50) NOT NULL REFERENCES patients(username) ON DELETE CASCADE,
    doctor_id VARCHAR(50) REFERENCES doctors(username) ON DELETE SET NULL
);
"""

appointments_table = """
CREATE TABLE IF NOT EXISTS appointments (
    id_appointment SERIAL PRIMARY KEY,
    appointment_date TIMESTAMP NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'scheduled',
    reason TEXT,
    patient_id VARCHAR(50) NOT NULL REFERENCES patients(username) ON DELETE CASCADE,
    doctor_id VARCHAR(50) REFERENCES doctors(username) ON DELETE SET NULL
);
"""

files_table = """
CREATE TABLE IF NOT EXISTS files (
    id_file SERIAL PRIMARY KEY,
    file_name VARCHAR(255) NOT NULL,
    original_name VARCHAR(255),
    url TEXT NOT NULL,
    mime_type VARCHAR(100),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    patient_id VARCHAR(50) NOT NULL REFERENCES patients(username) ON DELETE CASCADE,
    doctor_id VARCHAR(50) REFERENCES doctors(username) ON DELETE SET NULL,
    diagnosis_id INTEGER REFERENCES diagnosis(id_diagnosis) ON DELETE CASCADE,
    appointment_id INTEGER REFERENCES appointments(id_appointment) ON DELETE CASCADE
);
"""

users_table = """
CREATE TABLE IF NOT EXISTS users (
    username VARCHAR(50) PRIMARY KEY,
    hashed_password TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('patient', 'doctor', 'admin')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
"""


# ============================================================
#                     ROLE CREATION
# ============================================================

roles_sql = """
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname='patient') THEN
        CREATE ROLE patient;
    END IF;

    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname='doctor') THEN
        CREATE ROLE doctor;
    END IF;

    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname='anonymous') THEN
        CREATE ROLE anonymous;
    END IF;

    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname='admin') THEN
        CREATE ROLE admin LOGIN PASSWORD 'admin';
    END IF;
END $$;
"""


# ============================================================
#                     RLS + POLICIES
# ============================================================

rls_sql = """
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE diagnosis ENABLE ROW LEVEL SECURITY;

-- PATIENT POLICIES
DO $$
BEGIN
    BEGIN
        CREATE POLICY patients_patient ON patients
            FOR SELECT TO patient
            USING (username = current_user);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;

    BEGIN
        CREATE POLICY diagnosis_patient ON diagnosis
            FOR SELECT TO patient
            USING (patient_id = current_user);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;

    BEGIN
        CREATE POLICY doctors_patient ON doctors
            FOR SELECT TO patient
            USING (
                username IN (SELECT doctor_id FROM diagnosis WHERE patient_id = current_user)
            );
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;
    
-- DOCTOR POLICIES
    BEGIN
        CREATE POLICY diagnosis_doctor ON diagnosis
            FOR SELECT TO doctor
            USING (doctor_id = current_user);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;

    BEGIN
        CREATE POLICY patients_doctor ON patients
            FOR SELECT TO doctor
            USING (
                username IN (SELECT patient_id FROM diagnosis WHERE doctor_id = current_user)
            );
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;
    
-- ANONYMOUS POLICIES
    BEGIN
        CREATE POLICY diagnosis_anonymous ON diagnosis
            FOR SELECT TO anonymous
            USING (false);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;
END $$;
"""

rls_appointments_sql = """
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    -- El pacient veu només les seves cites
    BEGIN
        CREATE POLICY appointments_patient_select ON appointments
            FOR SELECT TO patient
            USING (patient_id = current_user);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;

    -- El doctor veu només les cites on participa
    BEGIN
        CREATE POLICY appointments_doctor_select ON appointments
            FOR SELECT TO doctor
            USING (doctor_id = current_user);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;

    -- Anonymous no veu res
    BEGIN
        CREATE POLICY appointments_anonymous_noaccess ON appointments
            FOR SELECT TO anonymous
            USING (false);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;
END $$;
"""

rls_files_sql = """
ALTER TABLE files ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    -- Pacient pot veure només fitxers associats a ell
    BEGIN
        CREATE POLICY files_patient_select ON files
            FOR SELECT TO patient
            USING (patient_id = current_user);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;

    -- Doctor pot veure els fitxers associats als seus patients, diagnosis o appointments
    BEGIN
        CREATE POLICY files_doctor_select ON files
            FOR SELECT TO doctor
            USING (
                -- Fitxers dels seus pacients
                patient_id IN (SELECT patient_id FROM diagnosis WHERE doctor_id = current_user)
                OR
            
                -- Fitxers associats a diagnòstics creats pel doctor
                diagnosis_id IN (SELECT id_diagnosis FROM diagnosis WHERE doctor_id = current_user)
                OR
            
                -- Fitxers associats a cites on participa el doctor
                appointment_id IN (SELECT id_appointment FROM appointments WHERE doctor_id = current_user)
            );
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;

    -- Anonymous no veu res
    BEGIN
        CREATE POLICY files_anonymous_noaccess ON files
            FOR SELECT TO anonymous
            USING (false);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;
END $$;
"""

# ============================================================
#                     GRANTS
# ============================================================

grants_sql = """
GRANT SELECT ON ALL TABLES IN SCHEMA public TO patient;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO doctor;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO admin;
"""


# ============================================================
#                     INIT DATABASE
# ============================================================

async def init_db(pool: asyncpg.Pool) -> None:
    """
    Initialize the database: tables, roles, RLS policies, grants, and test users.

    Args:
        pool (asyncpg.Pool): Connection pool to execute queries.

    Raises:
        Exception: If any step of database initialization fails.
    """
    try:
        async with pool.acquire() as conn:
            # Drop tables first to ensure a clean initialization (drop in dependency order)
            drop_tables = """
            DROP TABLE IF EXISTS files CASCADE;
            DROP TABLE IF EXISTS diagnosis CASCADE;
            DROP TABLE IF EXISTS appointments CASCADE;
            DROP TABLE IF EXISTS users CASCADE;
            DROP TABLE IF EXISTS patients CASCADE;
            DROP TABLE IF EXISTS doctors CASCADE;
            """
            await conn.execute(drop_tables)

            # Create tables
            await conn.execute(patients_table)
            await conn.execute(doctors_table)
            await conn.execute(diagnosis_table)
            await conn.execute(appointments_table)
            await conn.execute(files_table)
            await conn.execute(users_table)

            # Create roles
            await conn.execute(roles_sql)

            # Apply grants
            await conn.execute(grants_sql)

            # Apply RLS policies (patients, appointments, files)
            await conn.execute(rls_sql)
            await conn.execute(rls_appointments_sql)
            await conn.execute(rls_files_sql)

            # Seed data: insert 6 entries per table. Use parameterized queries and
            # hashed passwords for users.

            patients = [
                ("pat1", "Anna Martí", "1985-02-14", "12345678Z", "anna.marti@example.com", "+34 600 111 001"),
                ("pat2", "Joan Puig", "1978-07-22", "87654321X", "joan.puig@example.com", "+34 600 111 002"),
                ("pat3", "Marta Soler", "1992-11-03", "23456789D", "marta.soler@example.com", "+34 600 111 003"),
                ("pat4", "Oriol Ferrer", "1989-05-18", "34567890V", "oriol.ferrer@example.com", "+34 600 111 004"),
                ("pat5", "Laia Roca", "2000-09-30", "45678901G", "laia.roca@example.com", "+34 600 111 005"),
                ("pat6", "Marc Vidal", "1970-01-09", "56789012B", "marc.vidal@example.com", "+34 600 111 006"),
            ]

            doctors = [
                ("doc1", "Dr. Núria Pons", "Cardiology"),
                ("doc2", "Dr. Pere Sala", "Dermatology"),
                ("doc3", "Dr. Laia Bosch", "Pediatrics"),
                ("doc4", "Dr. Albert Serra", "General Medicine"),
                ("doc5", "Dr. Clara Puig", "Endocrinology"),
                ("doc6", "Dr. Jordi Mas", "Neurology"),
            ]

            # Insert patients (convert birthDate strings to date objects)
            for u, name, bdate, dni, email, phone in patients:
                bdate_val = bdate
                if isinstance(bdate, str):
                    # parse ISO date string to datetime.date
                    bdate_val = datetime.date.fromisoformat(bdate)
                await conn.execute(
                    "INSERT INTO patients (username, name, birthDate, dni, email, phone) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (username) DO NOTHING",
                    u, name, bdate_val, dni, email, phone
                )

            # Insert doctors
            for u, name, specialty in doctors:
                await conn.execute(
                    "INSERT INTO doctors (username, name, specialty) VALUES ($1, $2, $3) ON CONFLICT (username) DO NOTHING",
                    u, name, specialty
                )

            # Insert diagnosis (link patients and doctors)
            diagnoses = [
                ("2024-11-01", "I10", "Hypertension follow-up", "pat1", "doc1"),
                ("2025-01-10", "L20", "Eczema management", "pat2", "doc2"),
                ("2024-12-05", "J00", "Upper respiratory infection", "pat3", "doc4"),
                ("2025-02-20", "E11", "Type 2 diabetes check", "pat4", "doc5"),
                ("2025-03-15", "G40", "Seizure evaluation", "pat5", "doc6"),
                ("2024-10-30", "Z00", "Routine check", "pat6", "doc4"),
            ]
            for d_date, icd, desc, patient_id, doctor_id in diagnoses:
                d_date_val = d_date
                if isinstance(d_date, str):
                    d_date_val = datetime.date.fromisoformat(d_date)
                await conn.execute(
                    "INSERT INTO diagnosis (diagnosis_date, icd, description, patient_id, doctor_id) VALUES ($1, $2, $3, $4, $5)",
                    d_date_val, icd, desc, patient_id, doctor_id
                )

            # Insert appointments
            appointments = [
                ("2025-02-01 09:30:00", "scheduled", "Routine visit", "pat1", "doc1"),
                ("2025-02-02 11:00:00", "completed", "Skin rash consult", "pat2", "doc2"),
                ("2025-02-03 10:15:00", "cancelled", "Respiratory symptoms", "pat3", "doc4"),
                ("2025-02-10 14:00:00", "scheduled", "Diabetes review", "pat4", "doc5"),
                ("2025-02-12 16:30:00", "scheduled", "Neurology follow-up", "pat5", "doc6"),
                ("2025-02-15 09:00:00", "scheduled", "General check", "pat6", "doc4"),
            ]
            for a_date, status, reason, patient_id, doctor_id in appointments:
                a_date_val = a_date
                if isinstance(a_date, str):
                    # parse ISO datetime string to datetime.datetime
                    # allow both 'YYYY-MM-DD HH:MM:SS' and ISO format
                    try:
                        a_date_val = datetime.datetime.fromisoformat(a_date)
                    except ValueError:
                        a_date_val = datetime.datetime.strptime(a_date, "%Y-%m-%d %H:%M:%S")
                await conn.execute(
                    "INSERT INTO appointments (appointment_date, status, reason, patient_id, doctor_id) VALUES ($1, $2, $3, $4, $5)",
                    a_date_val, status, reason, patient_id, doctor_id
                )

            # Insert files (associate with patients/diagnosis/appointments)
            files = [
                ("report1.pdf", "blood_report.pdf", "https://example.com/files/report1.pdf", "application/pdf", "pat1", "doc1", 1, 1),
                ("skin_image.jpg", "lesion.jpg", "https://example.com/files/skin_image.jpg", "image/jpeg", "pat2", "doc2", 2, 2),
                ("xray.png", "chest_xray.png", "https://example.com/files/xray.png", "image/png", "pat3", "doc4", 3, 3),
                ("lab_results.pdf", "labs.pdf", "https://example.com/files/lab_results.pdf", "application/pdf", "pat4", "doc5", 4, 4),
                ("neuro_report.pdf", "neuro.pdf", "https://example.com/files/neuro_report.pdf", "application/pdf", "pat5", "doc6", 5, 5),
                ("checkup.docx", "checkup.docx", "https://example.com/files/checkup.docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "pat6", "doc4", 6, 6),
            ]
            for file_name, original_name, url, mime, patient_id, doctor_id, diagnosis_id, appointment_id in files:
                await conn.execute(
                    "INSERT INTO files (file_name, original_name, url, mime_type, patient_id, doctor_id, diagnosis_id, appointment_id) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)",
                    file_name, original_name, url, mime, patient_id, doctor_id, diagnosis_id, appointment_id
                )

            # Insert users (6 accounts) using hashed passwords
            seed_users = [
                ("pat1", "pass123", "patient"),
                ("pat2", "pass123", "patient"),
                ("pat3", "pass123", "patient"),
                ("pat4", "pass123", "patient"),
                ("doc1", "pass123", "doctor"),
                ("admin", "admin", "admin"),
            ]
            for username, password, role in seed_users:
                hashed = hash_password(password)
                await conn.execute(
                    "INSERT INTO users (username, hashed_password, role) VALUES ($1, $2, $3) ON CONFLICT (username) DO NOTHING",
                    username, hashed, role
                )

        logger.info("Clinical database initialized successfully with seed data.")

    except Exception as e:
        logger.error(f"Error initializing database: {e}")
        raise