import { ImageIcon } from "../icons";
import { cn } from "../../lib/utils";

/** Подпись → заглушка с иконкой; путь к картинке → фото. */
export const isImage = (v: string) => /^(data:|blob:|https?:|\/|\.{0,2}\/)|\.(webp|jpe?g|png|avif|gif|svg)(\?|$)/i.test(v);

export function PhotoPlaceholder({ label, className, compact = false }: { label?: string; className?: string; compact?: boolean }) {
  return (
    <div
      role="img"
      aria-label={label ?? "Фото"}
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-1.5 overflow-hidden bg-accent/60 text-muted-foreground",
        "bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(0_0_0/0.035)_14px_28px)]",
        className,
      )}
    >
      <ImageIcon className={compact ? "size-4" : "size-6"} strokeWidth={1.5} aria-hidden="true" />
      {label && !compact ? <span className="px-2 text-center text-xs leading-tight">{label}</span> : null}
    </div>
  );
}

/** Фото или заглушка — смотря что указано в конфиге. */
export function Photo({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  if (isImage(src))
    return <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className={cn("size-full object-cover", className)} />;
  return <PhotoPlaceholder label={src} className={className} />;
}
