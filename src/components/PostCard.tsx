import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import { PostImage } from "./PostImage";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      <PostBody content={post.content} />
      {post.kind === "image" && <PostImage src={post.imageUrl} alt={post.content} />}
      <PostActions likes={post.likes} comments={post.comments} />
    </article>
  );
}
