# `src/api/` — Parler au backend

`client.ts` contient une seule fonction : `apiFetch(path, options)`.
Tous les appels HTTP passent par elle pour :
1. Ajouter l'URL du backend (`VITE_API_URL`) et `Content-Type: application/json`.
2. Ajouter automatiquement le token JWT (`Authorization: Bearer ...`) s'il est dans `localStorage`.
3. Déclencher une déconnexion automatique (`chirpy:logout`) si le serveur répond `401`.
4. Transformer toute erreur HTTP (`!res.ok`) en vraie `Error` JS.
