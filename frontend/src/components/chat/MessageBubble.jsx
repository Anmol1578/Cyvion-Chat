import { withTransform } from "../../lib/imagekit";
import { MessageVideo } from "./MessageVideo";

// Compress + size images for the bubble (q-auto works for images; f-auto picks WebP/AVIF).
const IMAGE_TRANSFORM = "q-auto,w-640,f-auto";

export function MessageBubble({
  message,
  isGroupedWithPrev = false,
  isGroupedWithNext = false,
  onImageClick,
}) {
  const isOwnMessage = message.role === "me";
  const hasImage = Boolean(message.imageUrl);
  const hasVideo = Boolean(message.videoUrl);

  const cornerClasses = isOwnMessage
    ? [
        "rounded-2xl",
        isGroupedWithPrev ? "rounded-tr-md" : "",
        isGroupedWithNext ? "rounded-br-md" : "rounded-br-xs",
      ].join(" ")
    : [
        "rounded-2xl",
        isGroupedWithPrev ? "rounded-tl-md" : "",
        isGroupedWithNext ? "rounded-bl-md" : "rounded-bl-xs",
      ].join(" ");

  return (
    <div
      className={`animate-msg-in flex w-full ${
        isOwnMessage ? "justify-end" : "justify-start"
      } ${isGroupedWithPrev ? "mt-0.5" : "mt-3"}`}
    >
      <div
        className={`max-w-[min(86%,28rem)] px-3.5 py-2 text-[14.5px] leading-relaxed sm:max-w-[min(72%,28rem)] ${cornerClasses} ${
          isOwnMessage
            ? "bg-accent text-accent-foreground shadow-xs"
            : "border border-border/80 bg-background text-foreground shadow-2xs dark:bg-surface"
        }`}
      >
        {hasImage ? (
          <button
            type="button"
            onClick={() => onImageClick?.(message.imageUrl)}
            className="group relative mb-1.5 block overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="View image full size"
          >
            <img
              src={withTransform(message.imageUrl, IMAGE_TRANSFORM)}
              alt=""
              loading="lazy"
              className="max-h-52 max-w-full rounded-xl object-cover transition-transform duration-200 group-hover:scale-[1.02] sm:max-h-60"
            />
          </button>
        ) : null}

        {hasVideo ? <MessageVideo src={message.videoUrl} /> : null}

        {message.text ? (
          <p className="whitespace-pre-wrap wrap-break-word">{message.text}</p>
        ) : null}

        <p
          className={`mt-1 text-right text-[10.5px] tabular-nums leading-none ${
            isOwnMessage ? "text-accent-foreground/75" : "text-muted"
          }`}
        >
          {message.time}
        </p>
      </div>
    </div>
  );
}
