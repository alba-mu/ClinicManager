/**
 * @file App.tsx
 * @description Application root that defines routes and renders the global
 * layout with navigation, content, and footer.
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

/**
 * Root application component that configures public and protected routes.
 *
 * @returns {JSX.Element} The application layout with routing.
 */
export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Menu />

      <main className="container d-flex flex-column flex-grow-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<AboutUs />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/user" element={<UserInfo />} />

            {/* Patient Role */}
            <Route element={<RoleGuard allowedRoles={["patient"]} />}>
              <Route path="/me" element={<PatientInfo />} />
            </Route>

            {/* Doctor and Admin Roles */}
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