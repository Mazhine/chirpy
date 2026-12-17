import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";

/**
 * Supprime un post (DELETE /posts/:id) puis invalide ["posts"].
 */
export function useDeletePost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (postId: string): Promise<void> => {
      await apiFetch(`/posts/${postId}`, { method: "DELETE" });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["posts"] }),
  });
}
