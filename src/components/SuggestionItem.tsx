import type { User } from "../types";
import { Avatar } from "./Avatar";

interface SuggestionItemProps {
  user: User;
  isFollowing: boolean;
  onToggleFollow: (userId: string) => void;
}

export function SuggestionItem({ user, isFollowing, onToggleFollow }: SuggestionItemProps) {
  return (
    <li className="suggestion-item">
      <Avatar user={user} size={36} />
      <div className="suggestion-item__info">
        <strong>{user.displayName}</strong>
        <span>@{user.username}</span>
      </div>
      <button
        type="button"
        className="suggestion-item__btn"
        aria-pressed={isFollowing}
        onClick={() => onToggleFollow(user.id)}
      >
        {isFollowing ? "Abonné" : "Suivre"}
      </button>
    </li>
  );
}
