/**
 * @file Home.tsx
 * @description Public landing page with hero content, feature highlights, and a clinic map.
 */

import { Map, Marker } from 'pigeon-maps';
import { Link } from 'react-router-dom';
import { getToken } from "../utils/auth";
import { useState, useEffect } from "react";


/**
 * Renders the public home page with conditional messaging based on auth state.
 *
 * @returns {JSX.Element} The home page layout.
 */
export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!getToken());

  /**
   * Synchronizes the login state when the access token changes.
   *
   * @returns {void}
   */
  useEffect(() => {
    const handleStorage = () => setIsLoggedIn(!!getToken());
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  /**
   * Static clinic locations displayed on the map.
   *
   * @returns {Array<{ id: number; name: string; lat: number; lng: number }>} Location list.
   */
  const locations = [
    { id: 1, name: "Clínica Diagonal Mar", lat: 41.4088, lng: 2.2139 },
    { id: 2, name: "Clínica Eixample Central", lat: 41.3935, lng: 2.1645 },
    { id: 3, name: "Clínica Gràcia Salut", lat: 41.4026, lng: 2.1572 },
    { id: 4, name: "Clínica Les Corts", lat: 41.3858, lng: 2.1287 },
  ];

  return (
    <div className="homepage-container">
      <section className="hero-section text-center text-white d-flex align-items-center justify-content-center">
        <div className="container">
          {isLoggedIn ? (
            /* Message to logged-in users */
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
                Vés al teu perfil
              </Link>
            </>
          ) : (
            /* Message to guests */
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

      <section className="map-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold text-main">Les nostres clíniques</h2>
          <div className="map-container rounded shadow">
            <Map defaultCenter={[41.3950, 2.17]} defaultZoom={13} height={400}>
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