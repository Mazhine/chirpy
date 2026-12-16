interface PostImageProps {
  src: string;
  alt: string;
}

export function PostImage({ src, alt }: PostImageProps) {
  return (
    <figure className="post-image">
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}
