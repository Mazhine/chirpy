import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

/**
 * Page de connexion / inscription (/login).
 * Permet de se connecter ou de créer un compte (enregistré dans db.json).
 */
export function LoginPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isRegister, setIsRegister] = useState(false);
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
    const displayName = String(data.get("displayName") ?? "");

    try {
      if (isRegister) {
        await register(username, password, displayName);
      } else {
        await login(username, password);
      }
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur d'authentification");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="layout" style={{ maxWidth: "400px" }}>
      <h1>{isRegister ? "Créer un compte" : "Connexion à Chirpy"}</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {isRegister && (
          <label>
            Nom affiché
            <input name="displayName" type="text" required placeholder="Alice Martin" style={{ width: "100%", padding: "0.5rem" }} />
          </label>
        )}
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
          {pending ? "Envoi..." : isRegister ? "S'inscrire" : "Se connecter"}
        </button>
      </form>
      <p style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
        {isRegister ? "Déjà un compte ? " : "Pas encore de compte ? "}
        <button
          type="button"
          onClick={() => {
            setIsRegister((v) => !v);
            setError(null);
          }}
          style={{ background: "none", border: "none", color: "#4f46e5", cursor: "pointer", padding: 0 }}
        >
          {isRegister ? "Se connecter" : "S'inscrire"}
        </button>
      </p>
    </main>
  );
}
