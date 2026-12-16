import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { SuggestionList } from "./components/SuggestionList";
import { users } from "./data/seed";
import { useCreatePost } from "./hooks/useCreatePost";
import { useDeletePost } from "./hooks/useDeletePost";
import { usePosts } from "./hooks/usePosts";
import { useToggleLike } from "./hooks/useToggleLike";
import { useUpdatePost } from "./hooks/useUpdatePost";

const CURRENT_USER = "alice";

function App() {
  const { data: posts = [], isPending, error } = usePosts();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const updatePost = useUpdatePost();
  const deletePost = useDeletePost();

  return (
    <Layout header={<Header />} sidebar={<SuggestionList users={users} />}>
      <NewPostForm
        onCreate={(content) => createPost.mutate(content)}
        isPending={createPost.isPending}
        errorMessage={createPost.error?.message}
      />
      {isPending && <p>Chargement…</p>}
      {error && (
        <p role="alert" className="error-text">
          Erreur : {error.message}
        </p>
      )}
      {!isPending && !error && (
        <Feed
          posts={posts}
          currentUsername={CURRENT_USER}
          onToggleLike={(postId) => toggleLike.mutate(postId)}
          onUpdate={(postId, content) => updatePost.mutate({ postId, content })}
          onDelete={(postId) => deletePost.mutate(postId)}
        />
      )}
    </Layout>
  );
}

export default App;
