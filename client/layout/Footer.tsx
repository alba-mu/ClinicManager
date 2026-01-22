/**
 * ------------------------------------------------------------
 * Fitxer: Footer.tsx
 * ------------------------------------------------------------
 * Descripció:
 * Component React que representa el peu de pàgina de l'aplicació.
 * Es mostra de manera fixa al final de cada pàgina i inclou
 * informació bàsica del projecte i de l'autoria.
 *
 * Autor/a: Alba Muñoz
 * Data: 13/01/2026
 * ------------------------------------------------------------
 */
export default function Footer() {
    return (
        <footer className="text-center py-4 mt-auto border-top" style={{ backgroundColor: "var(--light-cyan)", borderTopColor: "var(--light-blue)" }}>
            <div className="container">
                <p className="mb-1 text-muted small">© 2026 Clinic API. All rights reserved.</p>
                <p className="mb-0 text-muted small">Developed by Alba Muñoz</p>
            </div>
        </footer>
    )
}