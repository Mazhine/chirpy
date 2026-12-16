interface PostActionsProps {
  likes: number;
  comments: number;
}

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button type="button" className="post-action-btn">
        ♥ {likes}
      </button>
      <button type="button" className="post-action-btn">
        💬 {comments}
      </button>
    </footer>
  );
}
