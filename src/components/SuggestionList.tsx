import type { User } from "../types";
import { SuggestionItem } from "./SuggestionItem";

interface SuggestionListProps {
  users: User[];
}

export function SuggestionList({ users }: SuggestionListProps) {
  return (
    <section className="suggestions">
      <h2>Qui suivre</h2>
      <ul className="suggestions__list">
        {users.map((user) => (
          <SuggestionItem key={user.id} user={user} />
        ))}
      </ul>
    </section>
  );
}
