import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";
import { apiFetch, TOKEN_KEY } from "../api/client";
import type { User } from "../types";

// Les 3 états possibles de la session :
// - loading : on vérifie si un token stocké est encore valide
// - anon    : personne n'est connecté
// - authed  : utilisateur connecté avec son token
type AuthState =
  | { status: "loading" }
  | { status: "anon" }
  | { status: "authed"; user: User; token: string };

// Les 2 seules transitions autorisées
type AuthAction =
  | { type: "login"; user: User; token: string }
  | { type: "logout" };

// Fonction pure qui calcule le nouvel état à partir de l'action
function authReducer(_state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "login":
      return { status: "authed", user: action.user, token: action.token };
    case "logout":
      return { status: "anon" };
  }
}

interface AuthValue {
  user: User | null;
  status: "loading" | "anon" | "authed";
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string, displayName: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

// État initial : si un token existe déjà, on démarre en "loading" le temps de vérifier /auth/me
function initAuth(): AuthState {
  return localStorage.getItem(TOKEN_KEY) ? { status: "loading" } : { status: "anon" };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuth);

  // 1. Au premier affichage, si un token existe, on vérifie qu'il est toujours valide auprès du backend
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return;

    const ctrl = new AbortController();
    apiFetch("/auth/me", { signal: ctrl.signal })
      .then((r) => r.json())
      .then((user: User) => dispatch({ type: "login", user, token }))
      .catch((err: Error) => {
        if (err.name === "AbortError") return;
        localStorage.removeItem(TOKEN_KEY);
        dispatch({ type: "logout" });
      });

    return () => ctrl.abort();
  }, []);

  // 2. Écoute l'événement "chirpy:logout" envoyé par apiFetch en cas d'erreur 401
  useEffect(() => {
    function onExpired() {
      localStorage.removeItem(TOKEN_KEY);
      dispatch({ type: "logout" });
    }
    window.addEventListener("chirpy:logout", onExpired);
    return () => window.removeEventListener("chirpy:logout", onExpired);
  }, []);

  async function login(username: string, password: string) {
    const res = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
    const { token, user } = (await res.json()) as { token: string; user: User };
    localStorage.setItem(TOKEN_KEY, token);
    dispatch({ type: "login", user, token });
  }

  async function register(username: string, password: string, displayName: string) {
    const res = await apiFetch("/auth/register", {
      method: "POST",
      body: JSON.stringify({ username, password, displayName }),
    });
    const { token, user } = (await res.json()) as { token: string; user: User };
    localStorage.setItem(TOKEN_KEY, token);
    dispatch({ type: "login", user, token });
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    dispatch({ type: "logout" });
  }

  const user = state.status === "authed" ? state.user : null;

  return (
    <AuthContext.Provider value={{ user, status: state.status, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personnalisé pour lire l'authentification depuis n'importe quel composant
export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth doit être utilisé à l'intérieur de <AuthProvider>");
  }
  return ctx;
}
