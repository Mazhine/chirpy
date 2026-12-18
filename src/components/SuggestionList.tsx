import { useFollows, useToggleFollow } from "../hooks/useFollows";
import type { User } from "../types";
import { SuggestionItem } from "./SuggestionItem";

interface SuggestionListProps {
  users: User[];
}

export function SuggestionList({ users }: SuggestionListProps) {
  const { data: followedIds = [] } = useFollows();
  const toggleFollow = useToggleFollow();

  return (
    <section className="suggestions">
      <h2>Qui suivre</h2>
      <ul className="suggestions__list">
        {users.map((user) => (
          <SuggestionItem
            key={user.id}
            user={user}
            isFollowing={followedIds.includes(user.id)}
            onToggleFollow={(userId) => toggleFollow.mutate(userId)}
          />
        ))}
      </ul>
    </section>
  );
}
