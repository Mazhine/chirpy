import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const claire: User = {
  id: "u-3",
  username: "claire",
  displayName: "Claire Moreau",
  avatarUrl: "",
  bio: "UI/UX designer & React enthousiaste.",
};

export const users: User[] = [alice, bob, claire];

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-16T07:30:00Z",
    likes: 42,
    comments: 3,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-16T08:10:00Z",
    likes: 7,
    comments: 0,
  },
  {
    id: "p-3",
    kind: "image",
    author: claire,
    content: "Nouvelle maquette du fil d'actualité Chirpy.",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop",
    createdAt: "2026-12-15T18:00:00Z",
    likes: 28,
    comments: 5,
  },
  {
    id: "p-4",
    kind: "text",
    author: alice,
    content: "Astuce TypeScript : utilisez les unions discriminées pour typer vos variantes proprement.",
    createdAt: "2026-12-14T14:20:00Z",
    likes: 19,
    comments: 2,
  },
  {
    id: "p-5",
    kind: "text",
    author: claire,
    content: "Un composant = une responsabilité claire et une interface de props explicite.",
    createdAt: "2026-12-13T10:00:00Z",
    likes: 14,
    comments: 1,
  },
];
