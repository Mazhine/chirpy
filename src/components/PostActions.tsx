interface PostActionsProps {
  likes: number;
  comments: number;
  isAuthor: boolean;
  onToggleLike: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function PostActions({
  likes,
  comments,
  isAuthor,
  onToggleLike,
  onEdit,
  onDelete,
}: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button type="button" className="post-action-btn" onClick={onToggleLike}>
        ♥ {likes}
      </button>
      <button type="button" className="post-action-btn">
        💬 {comments}
      </button>
      {isAuthor && (
        <>
          <button type="button" className="post-action-btn" onClick={onEdit}>
            Modifier
          </button>
          <button type="button" className="post-action-btn" onClick={onDelete}>
            Supprimer
          </button>
        </>
      )}
    </footer>
  );
}
