# `src/hooks/` — Lire et modifier les données serveur

On utilise **TanStack Query** (jamais `useState` pour les données du serveur) :
- `usePosts.ts` : lit `GET /posts` avec `useQuery`. Gère le cache, le chargement (`isPending`), les erreurs et l'annulation (`signal`).
- `useCreatePost.ts`, `useToggleLike.ts`, `useUpdatePost.ts`, `useDeletePost.ts` : utilisent `useMutation`. Après chaque succès (`onSuccess`), ils invalident `["posts"]` pour que le fil se mette à jour tout seul.
