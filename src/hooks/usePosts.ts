import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

/**
 * Charge la liste des posts depuis GET /posts.
 * TanStack Query gère le cache, le chargement (isPending), les erreurs et l'annulation (signal).
 */
export function usePosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: async ({ signal }): Promise<Post[]> => {
      const res = await apiFetch("/posts", { signal });
      return res.json();
    },
  });
}
