# `src/components/` — Les briques réutilisables

Un composant = un fichier, avec son interface `XxxProps` :
- **Mise en page :** `Layout.tsx` (3 zones en CSS Grid), `Header.tsx`.
- **Fil & Posts :** `Feed.tsx` (affiche la liste ou un message si vide), `PostCard.tsx` (gère son propre état local d'édition), `PostHeader.tsx`, `PostBody.tsx`, `PostImage.tsx`, `PostActions.tsx`, `NewPostForm.tsx`.
- **Divers :** `Avatar.tsx` (image ou initiales), `SuggestionList.tsx`, `SuggestionItem.tsx`.
- **Sécurité :** `ProtectedRoute.tsx` (redirige vers `/login` si `status === "anon"`).
