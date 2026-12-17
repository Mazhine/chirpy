import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

/**
 * Garde de route : protège une page qui nécessite d'être connecté.
 * - Si "loading" : on attend la vérification de session.
 * - Si "anon"    : on redirige vers /login en mémorisant la page demandée (state.from).
 * - Si "authed"  : on affiche la page enfant.
 */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return <p>Chargement de la session…</p>;
  }

  if (status === "anon") {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
