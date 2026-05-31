import { useMediaExists } from "../hooks/useMediaExists";
import type { ImageItem } from "../data/content";

/**
 * Renders a real image once the file exists at its path, otherwise an obvious
 * dimmed placeholder box labelled with the exact path to drop the file into.
 */
interface ImageMediaProps {
  image: ImageItem;
  className?: string;
  /** Tailwind aspect ratio class, e.g. "aspect-square". */
  aspect?: string;
  onClick?: () => void;
}

export default function ImageMedia({
  image,
  className = "",
  aspect = "aspect-[4/3]",
  onClick,
}: ImageMediaProps) {
  const exists = useMediaExists(image.src, "image");

  const base = `relative w-full overflow-hidden rounded-xl border border-white/10 bg-ink-800 ${aspect} ${className}`;

  const content = exists ? (
    <img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
    />
  ) : (
    <div className="absolute inset-0 grid place-items-center p-3 text-center">
      <div>
        <svg viewBox="0 0 24 24" className="mx-auto mb-2 h-8 w-8 text-white/30" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        <p className="text-xs font-medium text-white/70">{image.caption ?? image.alt}</p>
        <p className="mt-0.5 break-all text-[10px] text-white/40">{image.src}</p>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`View image: ${image.alt}`}
        className={`group cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${base}`}
      >
        {content}
      </button>
    );
  }

  return <div className={`group ${base}`}>{content}</div>;
}
