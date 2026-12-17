import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

/**
 * Modifie le texte d'un post existant (PATCH /posts/:id)
 * puis invalide ["posts"].
 */
export function useUpdatePost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ postId, content }: { postId: string; content: string }): Promise<Post> => {
      const res = await apiFetch(`/posts/${postId}`, {
        method: "PATCH",
        body: JSON.stringify({ content }),
      });
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["posts"] }),
  });
}
