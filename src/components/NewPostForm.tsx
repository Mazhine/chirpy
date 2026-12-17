import { useState, type FormEvent } from "react";

interface NewPostFormProps {
  onCreate: (content: string) => void;
  isPending: boolean;
  errorMessage?: string;
}

export function NewPostForm({ onCreate, isPending, errorMessage }: NewPostFormProps) {
  const [content, setContent] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;
    onCreate(trimmed);
    setContent("");
  }

  return (
    <form className="new-post-form" onSubmit={handleSubmit}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Quoi de neuf ?"
        rows={3}
        disabled={isPending}
      />
      {errorMessage && (
        <p className="error-text" role="alert">
          {errorMessage}
        </p>
      )}
      <div className="new-post-form__actions">
        <button type="submit" disabled={isPending || !content.trim()}>
          {isPending ? "Publication..." : "Poster"}
        </button>
      </div>
    </form>
  );
}
