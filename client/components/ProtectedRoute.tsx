/**
 * @file ProtectedRoute.tsx
 * @description Route guard that renders child routes only when a token exists.
 */
import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../utils/auth";

/**
 * Restricts nested routes to authenticated users.
 *
 * @returns {JSX.Element} A redirect to login or the nested route outlet.
 */
export default function ProtectedRoute() {
  const token = getToken();
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}