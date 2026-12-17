import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

/**
 * Crée un nouveau post (POST /posts) puis invalide ["posts"]
 * pour que le fil se recharge automatiquement.
 */
export function useCreatePost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (content: string): Promise<Post> => {
      const res = await apiFetch("/posts", {
        method: "POST",
        body: JSON.stringify({ content }),
      });
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["posts"] }),
  });
}
