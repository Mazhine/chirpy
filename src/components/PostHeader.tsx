import { Link } from "react-router";
import type { User } from "../types";
import { formatRelativeTime } from "../utils/date";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  return (
    <header className="post-header">
      <Avatar user={author} size={42} />
      <div className="post-header__meta">
        <div className="post-header__author">
          <Link to={`/profile/${author.username}`} style={{ color: "inherit", textDecoration: "none" }}>
            <strong>{author.displayName}</strong>
          </Link>
          <span className="post-header__username">@{author.username}</span>
        </div>
        <time className="post-header__date" dateTime={createdAt}>
          {formatRelativeTime(createdAt)}
        </time>
      </div>
    </header>
  );
}
