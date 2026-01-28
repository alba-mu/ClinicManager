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
import { Link } from "react-router-dom";
import clinicLogo from "../assets/clinic-logo.svg";

export default function Footer() {
  return (
    <footer className="footer-main pt-5 pb-3 mt-auto border-top">
      <div className="container">
        <div className="row gy-4">
          {/* Columna 1: Branding y Descripción */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img src={clinicLogo} alt="Clinic Logo" height="30" style={{ filter: 'brightness(0) invert(1)' }} />
              <span className="fw-bold text-white fs-5">CLINIC<span className="fw-light">MANAGER</span></span>
            </div>
            <p className="text-white-50 small pe-lg-5">
              Solución integral para la gestión de salud moderna. Comprometidos con la eficiencia y el cuidado del paciente.
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div className="col-lg-2 col-md-6">
            <h6 className="text-white fw-bold mb-3">Navegación</h6>
            <ul className="list-unstyled footer-links">
              <li><Link to="/" className="text-white-50 text-decoration-none small">Inicio</Link></li>
              <li><Link to="/about" className="text-white-50 text-decoration-none small">Sobre nosotros</Link></li>
            </ul>
          </div>

          {/* Columna 3: Información de Contacto (Simulada) */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-bold mb-3">Contacto</h6>
            <ul className="list-unstyled text-white-50 small">
              <li className="mb-2"><i className="bi bi-geo-alt me-2"></i> Calle Salud 123, Barcelona</li>
              <li className="mb-2"><i className="bi bi-telephone me-2"></i> +34 900 000 000</li>
              <li><i className="bi bi-envelope me-2"></i> info@clinicmanager.com</li>
            </ul>
          </div>
        </div>

        <hr className="my-4 border-secondary opacity-25" />

        {/* Créditos Finales */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <p className="mb-0 small text-white-50">
            © 2026 <strong>Clinic Manager</strong>. Todos los derechos reservados.
          </p>
          <p className="mb-0 small text-white-50">
            Developed by Alba Muñoz
          </p>
        </div>
      </div>
    </footer>
  );
}