import { useEffect, useState } from "react";

/**
 * Probes whether a media file actually exists at the given path.
 *
 * This powers the "obvious placeholder" behaviour: until the user drops a real
 * file at the path defined in content.ts, components fall back to a clearly
 * labelled placeholder box. Once the file exists, the real media renders.
 *
 * For images we use an Image() probe; for everything else (video) we issue a
 * lightweight HEAD request. Empty paths always resolve to "missing".
 */
export function useMediaExists(path: string | undefined, kind: "image" | "video" = "image") {
  const [exists, setExists] = useState<boolean | null>(null);

  useEffect(() => {
    if (!path) {
      setExists(false);
      return;
    }

    let cancelled = false;

    if (kind === "image") {
      const img = new Image();
      img.onload = () => !cancelled && setExists(true);
      img.onerror = () => !cancelled && setExists(false);
      img.src = path;
    } else {
      // HEAD request avoids downloading the whole video just to check existence.
      fetch(path, { method: "HEAD" })
        .then((res) => !cancelled && setExists(res.ok))
        .catch(() => !cancelled && setExists(false));
    }

    return () => {
      cancelled = true;
    };
  }, [path, kind]);

  return exists;
}
