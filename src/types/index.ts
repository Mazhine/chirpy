export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
}

interface PostBase {
  id: string;
  author: User;
  createdAt: string;
  likes: number;
  comments: number;
}

export interface TextPost extends PostBase {
  kind: "text";
  content: string;
}

export interface ImagePost extends PostBase {
  kind: "image";
  content: string;
  imageUrl: string;
}

export type Post = TextPost | ImagePost;
