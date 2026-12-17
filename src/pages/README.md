# `src/pages/` — Les écrans liés aux URLs

Une page correspond à une URL dans `App.tsx` :
- `FeedPage.tsx` (`/`) : page principale protégée.
- `LoginPage.tsx` (`/login`) : formulaire de connexion, puis retour à la page demandée.
- `ProfilePage.tsx` (`/profile/:username`) : lit `:username` avec `useParams()` et filtre les posts.
- `NotFoundPage.tsx` (`*`) : page 404.
