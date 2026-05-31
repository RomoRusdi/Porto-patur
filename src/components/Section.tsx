import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Reusable section wrapper with a warm-red script "label" above a serif title,
 * plus a scroll-triggered reveal. Used by most sections for visual consistency.
 */
interface SectionProps {
  id: string;
  label?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Center the heading block. */
  centered?: boolean;
}

export default function Section({
  id,
  label,
  title,
  intro,
  children,
  className = "",
  centered = false,
}: SectionProps) {
  return (
    <section id={id} className={`relative py-20 md:py-28 ${className}`}>
      <div className="container-x">
        {(label || title || intro) && (
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`mb-12 ${centered ? "text-center mx-auto max-w-2xl" : "max-w-3xl"}`}
          >
            {label && <p className="section-label mb-1">{label}</p>}
            {title && <h2 className="display-title">{title}</h2>}
            {intro && <p className="mt-5 text-base md:text-lg text-slate-400 leading-relaxed">{intro}</p>}
          </motion.header>
        )}
        {children}
      </div>
    </section>
  );
}

/** Shared scroll-reveal wrapper for inner blocks. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
