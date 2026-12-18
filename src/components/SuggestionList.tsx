import { useState } from "react";
import type { User } from "../types";
import { SuggestionItem } from "./SuggestionItem";

interface SuggestionListProps {
  users: User[];
}

export function SuggestionList({ users }: SuggestionListProps) {
  // État local : liste des IDs des utilisateurs suivis
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  function handleToggleFollow(userId: string) {
    setFollowedIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  }

  return (
    <section className="suggestions">
      <h2>Qui suivre</h2>
      <ul className="suggestions__list">
        {users.map((user) => (
          <SuggestionItem
            key={user.id}
            user={user}
            isFollowing={followedIds.includes(user.id)}
            onToggleFollow={handleToggleFollow}
          />
        ))}
      </ul>
    </section>
  );
}
