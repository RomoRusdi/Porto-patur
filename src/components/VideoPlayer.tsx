import { useState } from "react";
import { motion } from "framer-motion";
import Modal from "./Modal";
import { useMediaExists } from "../hooks/useMediaExists";
import type { VideoItem } from "../data/content";

/**
 * Lightweight video preview.
 *
 * PRIMARY (recommended) MODE — `href` is set:
 *   Shows a poster thumbnail with a play overlay. Clicking opens the real video
 *   externally (Google Drive / YouTube / Instagram / TikTok) in a new tab. No
 *   video bytes are ever loaded by the site, so the page stays fast & light.
 *
 * FALLBACK MODE — no `href`, but `embedUrl` or a local `src` file exists:
 *   Opens a modal that plays the embed/local file inline (heavier).
 *
 * PLACEHOLDER — nothing set yet:
 *   Shows an obvious labelled box telling you which poster to add and to set
 *   `href` in content.ts.
 *
 * `vertical` frames the poster as a 9:16 phone mockup for short-form content.
 */
interface VideoPlayerProps {
  video: VideoItem;
  vertical?: boolean;
  className?: string;
}

export default function VideoPlayer({ video, vertical = false, className = "" }: VideoPlayerProps) {
  const [open, setOpen] = useState(false);
  const posterExists = useMediaExists(video.poster, "image");
  const fileExists = useMediaExists(video.src, "video");

  const hasHref = Boolean(video.href && video.href.trim());
  const usesModal = !hasHref && (Boolean(video.embedUrl) || fileExists === true);
  const isInteractive = hasHref || usesModal;

  const aspect = vertical ? "aspect-[9/16]" : "aspect-video";

  // Shared visual content of the poster (image or gradient + labels/overlay).
  const PosterFace = (
    <>
      {/* Real poster preview, if provided */}
      {video.poster && posterExists && (
        <img
          src={video.poster}
          alt={video.label}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      )}

      {/* Cinematic gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-glow/20 via-transparent to-black/60" />

      {/* Play / open overlay */}
      <div className="absolute inset-0 grid place-items-center">
        <motion.span
          whileHover={{ scale: 1.1 }}
          className={`relative grid h-16 w-16 place-items-center rounded-full border backdrop-blur-sm transition ${
            isInteractive
              ? "border-white/40 bg-white/15 text-white group-hover:bg-accent group-hover:border-accent"
              : "border-white/20 bg-white/5 text-white/50"
          }`}
        >
          <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
          {/* Small "opens externally" badge for link mode */}
          {hasHref && (
            <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-accent text-white shadow">
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </span>
          )}
        </motion.span>
      </div>

      {/* Label chip when there's a real preview */}
      {isInteractive && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
          <p className="text-xs font-medium text-white">{video.label}</p>
          {hasHref && <p className="text-[10px] text-white/60">Tap to watch →</p>}
        </div>
      )}

      {/* Placeholder labels until media is added */}
      {!isInteractive && (
        <div className="absolute inset-x-0 bottom-0 p-3 text-center">
          <p className="text-xs font-medium text-white/80">{video.label}</p>
          <p className="mt-0.5 break-all text-[10px] text-white/40">
            {video.poster ? `add poster ${video.poster} · set href in content.ts` : "set href in content.ts"}
          </p>
        </div>
      )}
    </>
  );

  const faceClasses = `group relative block h-full w-full overflow-hidden rounded-xl border border-white/10 bg-ink-800 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${aspect}`;

  // Build the clickable face: an anchor (link mode), a button (modal mode),
  // or a static div (placeholder).
  let Face: React.ReactNode;
  if (hasHref) {
    Face = (
      <a
        href={video.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Watch ${video.label} (opens in a new tab)`}
        className={faceClasses}
      >
        {PosterFace}
      </a>
    );
  } else if (usesModal) {
    Face = (
      <button type="button" onClick={() => setOpen(true)} aria-label={`Play video: ${video.label}`} className={faceClasses}>
        {PosterFace}
      </button>
    );
  } else {
    Face = (
      <div aria-label={`${video.label} (placeholder)`} className={faceClasses}>
        {PosterFace}
      </div>
    );
  }

  return (
    <div className={className}>
      {vertical ? <PhoneFrame>{Face}</PhoneFrame> : Face}

      {/* Modal player — only used in fallback mode */}
      {usesModal && (
        <Modal open={open} onClose={() => setOpen(false)} label={`Video: ${video.label}`}>
          <div className={`mx-auto overflow-hidden rounded-xl bg-black ${vertical ? "max-w-sm" : "w-full"}`}>
            {video.embedUrl ? (
              <div className={vertical ? "aspect-[9/16]" : "aspect-video"}>
                <iframe
                  src={video.embedUrl}
                  title={video.label}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <video
                src={video.src}
                poster={video.poster}
                controls
                autoPlay
                playsInline
                className={`w-full ${vertical ? "aspect-[9/16] object-cover" : ""}`}
              />
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}

/** Decorative phone mockup frame for vertical 9:16 short-form content. */
function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[230px]">
      <div className="relative rounded-[2rem] border-[6px] border-ink-700 bg-ink-900 p-1.5 shadow-2xl shadow-black/50">
        {/* notch */}
        <div className="absolute left-1/2 top-2 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-ink-700" />
        <div className="overflow-hidden rounded-[1.5rem]">{children}</div>
      </div>
    </div>
  );
}
