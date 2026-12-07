import Image from "next/image";
import { imageBlur } from "@/lib/image-blur";

export default function SiteImage({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  position = "center",
  fit = "cover",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: "center" | "top" | "bottom";
  fit?: "cover" | "contain";
}) {
  const positions = { center: "object-center", top: "object-top", bottom: "object-bottom" };
  const fits = { cover: "object-cover", contain: "object-contain" };
  const positioned = /\b(absolute|fixed)\b/.test(className);
  const blur = imageBlur[src] ?? imageBlur[src.replace("-thumb.webp", ".webp")];
  return (
    <div className={`${positioned ? "" : "relative"} overflow-hidden bg-ink/10 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={blur ? "blur" : "empty"}
        blurDataURL={blur}
        className={`${fits[fit]} ${positions[position]}`}
      />
    </div>
  );
}
