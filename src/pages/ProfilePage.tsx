import { Link, useParams } from "react-router";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { SuggestionList } from "../components/SuggestionList";
import { useAuth } from "../context/AuthContext";
import { users } from "../data/seed";
import { useDeletePost } from "../hooks/useDeletePost";
import { useFollows } from "../hooks/useFollows";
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
  const { data: followedIds = [] } = useFollows(username);
  const toggleLike = useToggleLike();
  const updatePost = useUpdatePost();
  const deletePost = useDeletePost();

  const userPosts = posts.filter((p) => p.author.username === username);
  const followedUsers = users.filter((u) => followedIds.includes(u.id));

  return (
    <Layout header={<Header />} sidebar={<SuggestionList users={users} />}>
      <div style={{ marginBottom: "1rem" }}>
        <Link to="/">← Retour au fil</Link>
        <h2>Profil de @{username}</h2>
      </div>
      <section className="suggestions" style={{ marginBottom: "1rem" }}>
        <h3>Abonnements ({followedUsers.length})</h3>
        {followedUsers.length === 0 ? (
          <p style={{ margin: 0, color: "#6b7280" }}>Aucun abonnement pour l'instant.</p>
        ) : (
          <ul className="suggestions__list">
            {followedUsers.map((u) => (
              <li key={u.id}>
                <Link to={`/profile/${u.username}`}>
                  {u.displayName} (@{u.username})
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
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
