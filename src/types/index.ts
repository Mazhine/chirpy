// Un utilisateur de Chirpy (utilisé dans les posts, l'authentification et les suggestions)
export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string; // Si vide, on affiche les initiales dans <Avatar />
  bio: string;
}

// Champs communs à tous les types de posts
interface PostBase {
  id: string;
  author: User;
  createdAt: string; // Date ISO 8601 (ex: "2026-12-16T08:30:00Z")
  likes: number;
  comments: number;
}

// Post texte simple
export interface TextPost extends PostBase {
  kind: "text";
  content: string;
}

// Post avec image : TypeScript oblige à vérifier `post.kind === "image"` avant de lire `imageUrl`
export interface ImagePost extends PostBase {
  kind: "image";
  content: string;
  imageUrl: string;
}

// Union discriminée sur le champ `kind`
export type Post = TextPost | ImagePost;
