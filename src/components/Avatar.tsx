import type { User } from "../types";

interface AvatarProps {
  user: User;
  size?: number;
}

// Affiche l'image si avatarUrl est renseigné, sinon les 2 initiales du nom.
export function Avatar({ user, size = 48 }: AvatarProps) {
  if (user.avatarUrl) {
    return <img className="avatar" src={user.avatarUrl} alt="" width={size} height={size} />;
  }

  const initials = user.displayName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <span className="avatar avatar--initials" style={{ width: size, height: size }} aria-hidden="true">
      {initials}
    </span>
  );
}
