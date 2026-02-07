/**
 * @file RoleGuard.tsx
 * @description Route guard that restricts access based on user roles.
 */
import { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { authFetcher } from "../utils/auth";

/**
 * Props for role-based route protection.
 */
interface RoleGuardProps {
  allowedRoles: string[];
}

/**
 * Restricts nested routes to users with allowed roles.
 *
 * @param {RoleGuardProps} props - Component props.
 * @param {string[]} props.allowedRoles - The list of roles allowed to access the route.
 * @returns {JSX.Element} A spinner, redirect, or the nested route outlet.
 */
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

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}