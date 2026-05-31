import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ImageMedia from "./ImageMedia";
import { useMediaExists } from "../hooks/useMediaExists";
import type { ImageItem } from "../data/content";

/**
 * Responsive image grid with an accessible lightbox.
 *  - Click / Enter opens the lightbox.
 *  - Arrow keys navigate, ESC closes (handled here + within the overlay).
 *  - Keyboard-focusable thumbnails.
 */
interface GalleryProps {
  images: ImageItem[];
  /** grid column classes per breakpoint */
  columns?: string;
  aspect?: string;
}

export default function Gallery({
  images,
  columns = "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  aspect = "aspect-[4/5]",
}: GalleryProps) {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length]
  );
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, next, prev, close]);

  return (
    <>
      <div className={`grid gap-4 ${columns}`}>
        {images.map((img, i) => (
          <motion.div
            key={img.src}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
          >
            <ImageMedia image={img} aspect={aspect} onClick={() => setIndex(i)} />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <LightboxOverlay
            image={images[index]}
            count={images.length}
            position={index + 1}
            onClose={close}
            onNext={next}
            onPrev={prev}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function LightboxOverlay({
  image,
  count,
  position,
  onClose,
  onNext,
  onPrev,
}: {
  image: ImageItem;
  count: number;
  position: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  const exists = useMediaExists(image.src, "image");

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${position} of ${count}: ${image.alt}`}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

      {/* Controls */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-2xl text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        &times;
      </button>
      {count > 1 && (
        <>
          <NavBtn dir="left" onClick={(e) => { e.stopPropagation(); onPrev(); }} />
          <NavBtn dir="right" onClick={(e) => { e.stopPropagation(); onNext(); }} />
        </>
      )}

      <motion.figure
        key={image.src}
        className="relative z-[1] max-h-[85vh] w-full max-w-4xl"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {exists ? (
          <img src={image.src} alt={image.alt} className="mx-auto max-h-[80vh] w-auto rounded-lg" />
        ) : (
          <div className="mx-auto grid aspect-[4/3] w-full max-w-2xl place-items-center rounded-lg border border-white/10 bg-ink-800 p-6 text-center">
            <div>
              <p className="text-sm text-white/70">{image.caption ?? image.alt}</p>
              <p className="mt-1 break-all text-xs text-white/40">{image.src}</p>
            </div>
          </div>
        )}
        {image.caption && (
          <figcaption className="mt-3 text-center text-sm text-slate-400">
            {image.caption} <span className="text-slate-600">· {position}/{count}</span>
          </figcaption>
        )}
      </motion.figure>
    </motion.div>
  );
}

function NavBtn({ dir, onClick }: { dir: "left" | "right"; onClick: (e: React.MouseEvent) => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Previous image" : "Next image"}
      className={`absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        dir === "left" ? "left-4" : "right-4"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        {dir === "left" ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
      </svg>
    </button>
  );
}
