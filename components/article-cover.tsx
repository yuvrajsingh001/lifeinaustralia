import Image from "next/image";

export function ArticleCover({
  image,
  alt,
  credit,
  className = "",
}: {
  image: string;
  alt: string;
  credit?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="relative aspect-[16/9]">
        <Image src={image} alt={alt} fill className="object-cover" sizes="(min-width: 768px) 720px, 100vw" />
      </div>
      {credit ? (
        <figcaption className="px-1 pt-2 text-xs leading-relaxed text-muted-foreground">{credit}</figcaption>
      ) : null}
    </figure>
  );
}
