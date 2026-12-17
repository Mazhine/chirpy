import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { NewPostForm } from "../components/NewPostForm";
import { SuggestionList } from "../components/SuggestionList";
import { useAuth } from "../context/AuthContext";
import { users } from "../data/seed";
import { useCreatePost } from "../hooks/useCreatePost";
import { useDeletePost } from "../hooks/useDeletePost";
import { usePosts } from "../hooks/usePosts";
import { useToggleLike } from "../hooks/useToggleLike";
import { useUpdatePost } from "../hooks/useUpdatePost";

/**
 * Page principale (/) : assemble le Layout, le formulaire de création et le Feed.
 * Toutes les données serveur viennent des hooks TanStack Query.
 */
export function FeedPage() {
  const { user } = useAuth();
  const { data: posts = [], isPending, error } = usePosts();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const updatePost = useUpdatePost();
  const deletePost = useDeletePost();

  return (
    <Layout header={<Header />} sidebar={<SuggestionList users={users} />}>
      {user && (
        <NewPostForm
          onCreate={(content) => createPost.mutate(content)}
          isPending={createPost.isPending}
          errorMessage={createPost.error?.message}
        />
      )}
      {isPending && <p>Chargement…</p>}
      {error && (
        <p role="alert" className="error-text">
          Erreur : {error.message}
        </p>
      )}
      {!isPending && !error && (
        <Feed
          posts={posts}
          currentUsername={user?.username ?? ""}
          onToggleLike={(postId) => toggleLike.mutate(postId)}
          onUpdate={(postId, content) => updatePost.mutate({ postId, content })}
          onDelete={(postId) => deletePost.mutate(postId)}
        />
      )}
    </Layout>
  );
}
