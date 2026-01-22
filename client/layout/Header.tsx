/**
 * ------------------------------------------------------------
 * Fitxer: Header.tsx
 * ------------------------------------------------------------
 * Descripció:
 * Component React que representa la capçalera de l'aplicació.
 * Mostra el nom de la pàgina i proporciona una identificació
 * visual clara del projecte a l'usuari.
 *
 * Autor/a: Alba Muñoz
 * Data: 13/01/2026
 * ------------------------------------------------------------
 */

export default function Header() {
    return (
        <header className="py-4 text-center shadow-sm" style={{ backgroundColor: "var(--blue-slate)", color: "var(--light-cyan)" }}>
            <div className="container">
                <h1 className="fw-bold mb-1 fs-2">Clinic API</h1>
                <p className="mb-0 fs-6 opacity-90">Manage Clinic Database via API</p>
            </div>
        </header>
    )
}