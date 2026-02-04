/**
 * File: components/RoleGuard.tsx
 */
import { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { authFetcher } from "../utils/auth";

interface RoleGuardProps {
  allowedRoles: string[];
}

export default function RoleGuard({ allowedRoles }: RoleGuardProps) {
  const [user, setUser] = useState<{ role: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authFetcher<{ role: string }>("/api/users/me")
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  // Si no hay usuario o su rol no está permitido, redirigimos
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/user" replace />; // O a una página de "No autorizado"
  }

  return <Outlet />;
}