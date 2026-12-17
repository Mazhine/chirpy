# `src/types/` — Les formes des données

Ce dossier décrit à quoi ressemblent nos données en TypeScript :
- `User` : un utilisateur (`id`, `username`, `displayName`, `avatarUrl`, `bio`).
- `Post` : une **union discriminée** (`kind: "text" | "image"`). Grâce à ça, TypeScript nous empêche de lire `post.imageUrl` sur un post texte.

**Si le prof demande :** *"Pourquoi une union discriminée ?"*
→ Pour éviter les bugs : un post image a forcément une `imageUrl`, un post texte n'en a pas.
