import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

/**
 * Page de connexion (/login).
 * Après connexion réussie, redirige vers la page demandée avant la redirection (state.from) ou "/".
 */
export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? "/";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const data = new FormData(e.currentTarget);
    const username = String(data.get("username") ?? "");
    const password = String(data.get("password") ?? "");

    try {
      await login(username, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Identifiants invalides");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="layout" style={{ maxWidth: "400px" }}>
      <h1>Connexion à Chirpy</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <label>
          Nom d'utilisateur
          <input name="username" type="text" required placeholder="alice" style={{ width: "100%", padding: "0.5rem" }} />
        </label>
        <label>
          Mot de passe
          <input name="password" type="password" required placeholder="••••••" style={{ width: "100%", padding: "0.5rem" }} />
        </label>
        {error && (
          <p role="alert" style={{ color: "crimson", margin: 0 }}>
            {error}
          </p>
        )}
        <button type="submit" disabled={pending} className="suggestion-item__btn">
          {pending ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
