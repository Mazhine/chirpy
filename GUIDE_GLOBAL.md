# Guide Global — Comprendre Chirpy (TP Complet)

Ce projet rassemble **tous les modules du cours** dans une seule application simple et propre.

---

## L'ordre exact pour comprendre le projet (du plus simple au plus complet)

1. **`src/types/index.ts`** *(Module 1)*  
   Commencez ici pour voir la forme des données (`User` et `Post`).
2. **`src/components/`** *(Modules 1 & 2)*  
   Les briques visuelles réutilisables (`Avatar`, `PostCard`, `Feed`, `Layout`, `NewPostForm`). Elles reçoivent des `props` et utilisent `useState` uniquement pour l'état local (ex : le texte d'un formulaire ou le mode édition d'un post).
3. **`src/api/client.ts`** *(Module 4)*  
   La fonction `apiFetch` qui centralise tous les appels HTTP vers le backend et gère le token.
4. **`src/hooks/`** *(Module 4)*  
   Les hooks TanStack Query (`usePosts`, `useCreatePost`, `useToggleLike`, `useUpdatePost`, `useDeletePost`) qui parlent au backend et mettent à jour le cache automatiquement.
5. **`src/context/AuthContext.tsx`** *(Module 5)*  
   Le Context d'authentification (`useReducer` + `useAuth()`) qui partage l'utilisateur connecté dans toute l'app.
6. **`src/pages/` et `src/App.tsx`** *(Module 5)*  
   Les 4 pages (`FeedPage`, `LoginPage`, `ProfilePage`, `NotFoundPage`) et le routeur React Router avec `ProtectedRoute`.
7. **`src/main.tsx`**  
   Le point d'entrée qui branche `QueryClientProvider` (données serveur) et `AuthProvider` (utilisateur connecté) autour de `<App />`.

---

## Résumé des 3 règles d'or pour répondre au prof

1. **Server state vs Client state :** Les données du serveur (`posts`) vivent dans **TanStack Query** (`useQuery`), jamais dans `useState`. `useState` sert uniquement aux formulaires et à l'UI locale.
2. **Un seul point d'entrée HTTP :** Aucun `fetch()` dans les composants, tout passe par `apiFetch`.
3. **Pages vs Composants :** Une **page** connaît l'URL (`useParams`, `useNavigate`) et assemble des **composants** qui ne connaissent que leurs `props`.
