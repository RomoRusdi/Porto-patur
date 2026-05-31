import { useEffect, useRef, useState } from "react";

/**
 * Animates a number from `from` to `to` once the element scrolls into view.
 * Returns the current value plus a ref to attach to the element to observe.
 */
export function useCountUp(to: number, from = 0, duration = 1800) {
  const [value, setValue] = useState(from);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !started.current) {
          started.current = true;

          // Respect reduced-motion: jump straight to the final value.
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setValue(to);
            return;
          }

          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            // easeOutCubic for a snappy-then-settling count
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(from + (to - from) * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [to, from, duration]);

  return { value, ref };
}
