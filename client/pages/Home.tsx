import { Map, Marker } from 'pigeon-maps';
import { Link } from 'react-router-dom';
import clinicImage from '../assets/clinic-main.jpg'; // Asegúrate de tener una imagen para la sección Hero

export default function HomePage() {
  // Coordenadas de ejemplo para los marcadores
  const locations = [
    { id: 1, name: "Clínica Central Barcelona", lat: 41.3851, lng: 2.1734 },
    { id: 2, name: "Clínica Sede Madrid", lat: 40.4168, lng: -3.7038 },
    { id: 3, name: "Clínica Valencia Centro", lat: 39.4699, lng: -0.3763 },
    { id: 4, name: "Clínica Sevilla Este", lat: 37.3891, lng: -5.9845 },
  ];

  return (
    <div className="homepage-container">
      {/* Sección Hero */}
      <section className="hero-section text-center text-white d-flex align-items-center justify-content-center">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">
            Tu Salud, Nuestra Prioridad
          </h1>
          <p className="lead mb-4">
            Gestión médica eficiente y accesible para pacientes y profesionales.
          </p>
          <Link
            to="/login"
            className="btn btn-palette-primary btn-lg px-5 py-3"
          >
            Iniciar Sesión
          </Link>
        </div>
      </section>

      {/* Sección de Características/Funcionalidades */}
      <section className="features-section py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold text-main">¿Qué puedes hacer con Clinic Manager?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="feature-card p-4 text-center h-100">
                <i className="bi bi-person-lines-fill feature-icon mb-3"></i>
                <h3 className="h5 fw-bold mb-2">Gestión de Pacientes</h3>
                <p className="text-secondary">
                  Administra expedientes, historial médico y datos de contacto de forma segura y eficiente.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card p-4 text-center h-100">
                <i className="bi bi-calendar-check-fill feature-icon mb-3"></i>
                <h3 className="h5 fw-bold mb-2">Citas Online</h3>
                <p className="text-secondary">
                  Programa y gestiona citas fácilmente, recordatorios automáticos para reducir ausencias.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card p-4 text-center h-100">
                <i className="bi bi-heart-pulse-fill feature-icon mb-3"></i>
                <h3 className="h5 fw-bold mb-2">Historial Clínico</h3>
                <p className="text-secondary">
                  Acceso rápido y seguro a diagnósticos, tratamientos y resultados de pruebas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección del Mapa */}
      <section className="map-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold text-main">Nuestras Clínicas</h2>
          <div className="map-container rounded shadow">
            <Map defaultCenter={[40.0, -2.0]} defaultZoom={6} height={400}>
              {locations.map((loc) => (
                <Marker
                  key={loc.id}
                  anchor={[loc.lat, loc.lng]}
                  payload={loc.name}
                  width={30}
                  height={40}
                  color="var(--accent)"
                />
              ))}
            </Map>
          </div>
        </div>
      </section>
    </div>
  );
}