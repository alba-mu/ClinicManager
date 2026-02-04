/**
 * File: Home.tsx
 * Description: Public home page with hero, feature cards and a map of clinics.
 */

import { Map, Marker } from 'pigeon-maps';
import { Link } from 'react-router-dom';
import { getToken } from "../utils/auth";
import { useState, useEffect } from "react";


export default function HomePage() {
  // Estado para saber si el usuario está logueado
  const [isLoggedIn, setIsLoggedIn] = useState(!!getToken());

  // Actualizamos el estado si cambia el token (por ejemplo, al cerrar sesión)
  useEffect(() => {
    const handleStorage = () => setIsLoggedIn(!!getToken());
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Example coordinates for map markers
  const locations = [
    { id: 1, name: "Clínica Central Barcelona", lat: 41.3851, lng: 2.1734 },
    { id: 2, name: "Clínica Sede Madrid", lat: 40.4168, lng: -3.7038 },
    { id: 3, name: "Clínica Valencia Centro", lat: 39.4699, lng: -0.3763 },
    { id: 4, name: "Clínica Sevilla Este", lat: 37.3891, lng: -5.9845 },
  ];

  return (
    <div className="homepage-container">
      {/* Hero section */}
      <section className="hero-section text-center text-white d-flex align-items-center justify-content-center">
        <div className="container">
          {isLoggedIn ? (
            /* Mensaje para usuarios logueados */
            <>
              <h1 className="display-4 fw-bold mb-3">
                Benvingut/da de nou!
              </h1>
              <p className="lead mb-4">
                Pots accedir al teu perfil per gestionar les teves dades.
              </p>
              <Link
                to="/user"
                className="btn btn-palette-primary btn-lg px-5 py-3 fw-bold shadow-lg"
              >
                Vés al meu perfil
              </Link>
            </>
          ) : (
            /* Mensaje para usuarios NO logueados */
            <>
              <h1 className="display-4 fw-bold mb-3">
                La teva salut, la nostra prioritat
              </h1>
              <p className="lead mb-4">
                Gestió mèdica eficient i accessible per a pacients i professionals.
              </p>
              <Link
                to="/login"
                className="btn btn-palette-primary btn-lg px-5 py-3 fw-bold shadow-lg"
              >
                Inicia sessió
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Features section */}
      <section className="features-section py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold text-main">Què pots fer amb Clinic Manager?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="feature-card p-4 text-center h-100">
                <i className="bi bi-person-lines-fill feature-icon mb-3"></i>
                <h3 className="h5 fw-bold mb-2">Gestió de pacients</h3>
                <p className="text-secondary">
                  Administra expedients, historial mèdic i dades de contacte de manera segura i eficient.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card p-4 text-center h-100">
                <i className="bi bi-calendar-check-fill feature-icon mb-3"></i>
                <h3 className="h5 fw-bold mb-2">Cites en línia</h3>
                <p className="text-secondary">
                  Programa i gestiona cites fàcilment, amb recordatoris automàtics per reduir les incompareixences.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card p-4 text-center h-100">
                <i className="bi bi-heart-pulse-fill feature-icon mb-3"></i>
                <h3 className="h5 fw-bold mb-2">Historial clínic</h3>
                <p className="text-secondary">
                  Accés ràpid i segur a diagnòstics, tractaments i resultats de proves.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="map-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold text-main">Les nostres clíniques</h2>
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