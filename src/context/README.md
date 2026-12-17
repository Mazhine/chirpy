# `src/context/` — L'utilisateur connecté partout

`AuthContext.tsx` évite le **prop drilling** (passer `user` à travers 5 composants).
- `useReducer` gère 3 états propres : `"loading"`, `"anon"`, `"authed"`.
- Au démarrage, un `useEffect` vérifie le token dans `localStorage` via `GET /auth/me`.
- `useAuth()` permet à n'importe quel composant (`Header`, `FeedPage`, `ProtectedRoute`...) de lire `user`, `status`, `login` et `logout`.
