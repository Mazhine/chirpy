import { Link, useParams } from "react-router";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { SuggestionList } from "../components/SuggestionList";
import { useAuth } from "../context/AuthContext";
import { users } from "../data/seed";
import { useDeletePost } from "../hooks/useDeletePost";
import { usePosts } from "../hooks/usePosts";
import { useToggleLike } from "../hooks/useToggleLike";
import { useUpdatePost } from "../hooks/useUpdatePost";

/**
 * Page de profil (/profile/:username).
 * Lit le paramètre dynamique `username` dans l'URL avec useParams().
 */
export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { user } = useAuth();
  const { data: posts = [], isPending } = usePosts();
  const toggleLike = useToggleLike();
  const updatePost = useUpdatePost();
  const deletePost = useDeletePost();

  const userPosts = posts.filter((p) => p.author.username === username);

  return (
    <Layout header={<Header />} sidebar={<SuggestionList users={users} />}>
      <div style={{ marginBottom: "1rem" }}>
        <Link to="/">← Retour au fil</Link>
        <h2>Profil de @{username}</h2>
      </div>
      {isPending ? (
        <p>Chargement…</p>
      ) : (
        <Feed
          posts={userPosts}
          currentUsername={user?.username ?? ""}
          onToggleLike={(postId) => toggleLike.mutate(postId)}
          onUpdate={(postId, content) => updatePost.mutate({ postId, content })}
          onDelete={(postId) => deletePost.mutate(postId)}
        />
      )}
    </Layout>
  );
}
