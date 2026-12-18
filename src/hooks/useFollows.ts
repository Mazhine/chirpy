import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";

/**
 * Récupère la liste des IDs des utilisateurs suivis par l'utilisateur connecté.
 */
export function useFollows(username?: string) {
  return useQuery({
    queryKey: ["follows", username ?? "me"],
    queryFn: async ({ signal }): Promise<string[]> => {
      const path = username ? `/follows?username=${encodeURIComponent(username)}` : "/follows";
      const res = await apiFetch(path, { signal });
      return res.json();
    },
  });
}

/**
 * Suit ou ne suit plus un utilisateur (POST /users/:id/follow),
 * puis invalide ["follows"] pour mettre à jour l'interface.
 */
export function useToggleFollow() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      const res = await apiFetch(`/users/${userId}/follow`, { method: "POST" });
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["follows"] }),
  });
}
