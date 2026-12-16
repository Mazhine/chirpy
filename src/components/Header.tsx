interface HeaderProps {
  title?: string;
  tagline?: string;
}

export function Header({
  title = "Chirpy",
  tagline = "Des idées courtes, en temps réel.",
}: HeaderProps) {
  return (
    <div className="app-header">
      <h1>{title}</h1>
      <p>{tagline}</p>
    </div>
  );
}
