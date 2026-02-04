/**
 * File: App.tsx
 * Description: Application root component. Sets up routing and renders
 * the global layout (Menu and Footer) and the main content area.
 */

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Login from "./pages/Login";
import UserInfo from "./pages/protected/UserInfo";
import PatientsCRUD from "./pages/protected/PatientsCRUD";
import PatientInfo from "./pages/protected/PatientInfo";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleGuard from "./components/RoleGuard";
import Menu from "./layout/Menu";
import Footer from "./layout/Footer";

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Menu />

      <main className="container d-flex flex-column flex-grow-1">
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<AboutUs />} />

          {/* Nivel 1: Protección de Logueo (Cualquier usuario autenticado) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/user" element={<UserInfo />} />

            {/* Nivel 2: Protección por Roles Específicos */}

            {/* Solo Pacientes */}
            <Route element={<RoleGuard allowedRoles={["patient"]} />}>
              <Route path="/me" element={<PatientInfo />} />
            </Route>

            {/* Solo Doctores o Admins */}
            <Route element={<RoleGuard allowedRoles={["doctor", "admin"]} />}>
              <Route path="/patients" element={<PatientsCRUD />} />
            </Route>

          </Route>
        </Routes>
      </main>

      <Footer />
    </div >
  );
}