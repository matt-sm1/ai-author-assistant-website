import MediaImage from "@/frontend/components/ui/MediaImage";
import { cn } from "@/frontend/lib/utils";

function featuredIsVideo(src) {
  return /\/video\/upload\/|\.(?:mp4|m4v|mov|ogv|ogg|webm|m3u8)(?:[?#]|$)/i.test(
    src,
  );
}

export default function PostFeaturedImage({
  src,
  title,
  alt,
  variant = "hero",
}) {
  if (!src) return null;

  const isVideo = featuredIsVideo(src);
  const imageAlt = alt?.trim() || (title ? `Featured image for ${title}` : "");
  const isInline = variant === "inline";

  if (isInline) {
    const frameClass = "m-0 w-full overflow-hidden rounded-2xl";
    const mediaClass = "block h-auto w-full rounded-2xl";

    if (isVideo) {
      return (
        <figure className={frameClass}>
          <video
            className={mediaClass}
            src={src}
            controls
            playsInline
            preload="metadata"
            aria-label={`Featured video for ${title || "post"}`}
          />
        </figure>
      );
    }

    return (
      <figure className={frameClass}>
        <MediaImage
          src={src}
          alt={imageAlt}
          priority
          barePlaceholder
          sizes="(max-width: 1024px) 100vw, min(1344px, 100vw)"
          className={mediaClass}
        />
      </figure>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-[16/8] w-full overflow-hidden bg-muted",
      )}
    >
      {isVideo ? (
        <video
          className="h-full w-full object-cover"
          src={src}
          controls
          autoPlay
          muted
          playsInline
          preload="metadata"
          aria-label={`Featured video for ${title || "post"}`}
        />
      ) : (
        <MediaImage
          src={src}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
        />
      )}
    </div>
  );
}