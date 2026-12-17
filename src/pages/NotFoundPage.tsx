import { Link } from "react-router";

// Page 404 affichée pour toute URL inconnue (path="*")
export function NotFoundPage() {
  return (
    <main className="layout">
      <h1>404 — Page introuvable</h1>
      <p>Cette page n'existe pas sur Chirpy.</p>
      <Link to="/">Retour à l'accueil</Link>
    </main>
  );
}
