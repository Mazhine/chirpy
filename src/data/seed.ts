import type { User } from "../types";

// Liste d'utilisateurs utilisée pour la barre latérale "Qui suivre"
export const users: User[] = [
  {
    id: "u-1",
    username: "alice",
    displayName: "Alice Martin",
    avatarUrl: "",
    bio: "Dev front-end.",
  },
  {
    id: "u-2",
    username: "bob",
    displayName: "Bob Diallo",
    avatarUrl: "",
    bio: "Data engineer, café serré.",
  },
  {
    id: "u-3",
    username: "claire",
    displayName: "Claire Moreau",
    avatarUrl: "",
    bio: "UI/UX designer & React enthousiaste.",
  },
];
