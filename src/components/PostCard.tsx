import { useState } from "react";
import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import { PostImage } from "./PostImage";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  currentUsername: string;
  onToggleLike: (postId: string) => void;
  onUpdate: (postId: string, content: string) => void;
  onDelete: (postId: string) => void;
}

export function PostCard({
  post,
  currentUsername,
  onToggleLike,
  onUpdate,
  onDelete,
}: PostCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(post.content);

  function handleSave() {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onUpdate(post.id, trimmed);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraft(post.content);
    setIsEditing(false);
  }

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {isEditing ? (
        <div className="post-edit">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
          />
          <div className="post-edit__actions">
            <button type="button" onClick={handleSave} disabled={!draft.trim()}>
              Enregistrer
            </button>
            <button type="button" onClick={handleCancel}>
              Annuler
            </button>
          </div>
        </div>
      ) : (
        <PostBody content={post.content} />
      )}
      {post.kind === "image" && <PostImage src={post.imageUrl} alt={post.content} />}
      <PostActions
        likes={post.likes}
        comments={post.comments}
        isAuthor={post.author.username === currentUsername}
        onToggleLike={() => onToggleLike(post.id)}
        onEdit={() => {
          setDraft(post.content);
          setIsEditing(true);
        }}
        onDelete={() => onDelete(post.id)}
      />
    </article>
  );
}
