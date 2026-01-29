/**
 * File: components/ProtectedRoute.tsx
 * Description: Route guard that renders child routes only when a token exists.
 */
import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../utils/auth";

export default function ProtectedRoute() {
  const token = getToken();
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}