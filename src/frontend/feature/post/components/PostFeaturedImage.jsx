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
    return (
      <div className="flex w-full justify-center overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--theme-surface-muted,#f8f8f8)]">
        {isVideo ? (
          <video
            className="max-h-[32rem] w-full rounded-lg object-contain"
            src={src}
            controls
            playsInline
            preload="metadata"
            aria-label={`Featured video for ${title || "post"}`}
          />
        ) : (
          <MediaImage
            src={src}
            alt={imageAlt}
            width={1344}
            height={756}
            priority
            sizes="(max-width: 1024px) 100vw, 1344px"
            className="h-auto max-h-[32rem] w-full rounded-lg object-contain"
          />
        )}
      </div>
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