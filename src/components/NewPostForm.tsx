import { useState, type FormEvent } from "react";
import { z } from "zod";

// Schéma de validation Zod (Module 3) : 1 à 280 caractères après trim()
const PostSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Le contenu ne peut pas être vide")
    .max(280, "Maximum 280 caractères"),
});

interface NewPostFormProps {
  onCreate: (content: string) => void;
  isPending: boolean;
  errorMessage?: string;
}

export function NewPostForm({ onCreate, isPending, errorMessage }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setValidationError(res.error.issues[0]?.message ?? "Erreur de validation");
      return;
    }
    setValidationError(null);
    onCreate(res.data.content);
    setContent("");
  }

  const displayedError = validationError ?? errorMessage;

  return (
    <form className="new-post-form" onSubmit={handleSubmit}>
      <textarea
        value={content}
        onChange={(e) => {
          setContent(e.target.value);
          if (validationError) setValidationError(null);
        }}
        placeholder="Quoi de neuf ?"
        rows={3}
        disabled={isPending}
      />
      {displayedError && (
        <p className="error-text" role="alert">
          {displayedError}
        </p>
      )}
      <div className="new-post-form__actions" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.85rem", color: content.length > 280 ? "crimson" : "#6b7280" }}>
          {280 - content.length} caractères restants
        </span>
        <button type="submit" disabled={isPending || content.trim() === ""}>
          {isPending ? "Publication..." : "Poster"}
        </button>
      </div>
    </form>
  );
}
