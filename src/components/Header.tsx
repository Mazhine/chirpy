import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

interface HeaderProps {
  title?: string;
  tagline?: string;
}

export function Header({
  title = "Chirpy",
  tagline = "Des idées courtes, en temps réel.",
}: HeaderProps) {
  const { user, logout } = useAuth();

  return (
    <div className="app-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <h1>
          <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
            {title}
          </Link>
        </h1>
        <p>{tagline}</p>
      </div>
      <nav style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
        {user ? (
          <>
            <Link to={`/profile/${user.username}`}>@{user.username}</Link>
            <button type="button" onClick={logout} className="post-action-btn">
              Déconnexion
            </button>
          </>
        ) : (
          <Link to="/login">Connexion</Link>
        )}
      </nav>
    </div>
  );
}
