// Clé unique utilisée pour stocker le token JWT dans le navigateur
export const TOKEN_KEY = "chirpy.token";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

/**
 * Point d'entrée unique pour tous les appels HTTP vers le backend.
 * - Ajoute automatiquement l'URL de base et le header Content-Type JSON.
 * - Ajoute le token Bearer s'il existe dans localStorage.
 * - Déclenche la déconnexion automatique si le serveur répond 401 (token expiré).
 * - Transforme toute réponse HTTP en erreur (!res.ok) en Error JS lisible.
 */
export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const token = localStorage.getItem(TOKEN_KEY);

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  // Si le token est refusé (401), on prévient AuthProvider via un événement global
  if (res.status === 401) {
    window.dispatchEvent(new Event("chirpy:logout"));
  }

  if (!res.ok) {
    const body: { error?: string } = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }

  return res;
}
