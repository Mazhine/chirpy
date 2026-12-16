import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
  currentUsername: string;
  onToggleLike: (postId: string) => void;
  onUpdate: (postId: string, content: string) => void;
  onDelete: (postId: string) => void;
}

export function Feed({
  posts,
  currentUsername,
  onToggleLike,
  onUpdate,
  onDelete,
}: FeedProps) {
  if (posts.length === 0) {
    return <p className="feed-empty">Aucun post pour l'instant.</p>;
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          currentUsername={currentUsername}
          onToggleLike={onToggleLike}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
