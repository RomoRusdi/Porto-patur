import { motion } from "framer-motion";
import Aurora from "../components/Aurora";
import { hero, site } from "../data/content";
import { useMediaExists } from "../hooks/useMediaExists";

/**
 * Cinematic hero: big script logotype, name/role, friendly callouts, dual CTAs,
 * and a background. Background priority (lightest first):
 *   1. static poster image  (light — recommended)
 *   2. looping showreel video (heavier, only if the .mp4 exists)
 *   3. animated aurora gradient (no media yet)
 */
export default function Hero() {
  const showreelExists = useMediaExists(hero.showreel.src, "video");
  const posterExists = useMediaExists(hero.showreel.poster, "image");

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden bg-navy-fade pt-24">
      {/* Background: static poster image, else looping video, else aurora */}
      {posterExists ? (
        <img
          src={hero.showreel.poster}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
      ) : showreelExists ? (
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          src={hero.showreel.src}
          autoPlay
          loop
          muted
          playsInline
        />
      ) : (
        <Aurora />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-ink-950/60 to-ink-950" />

      <div className="container-x relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-script text-3xl text-accent"
        >
          {hero.greeting}
        </motion.p>

        {/* Big display logotype */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-script text-6xl leading-none text-white sm:text-7xl md:text-8xl lg:text-9xl"
        >
          {hero.logotype}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-accent">{site.tagline}</span>
          <span className="h-px w-10 bg-white/20" />
          <span className="text-sm text-slate-400">
            {site.name} · {site.age} y.o
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-4 font-display text-2xl font-medium text-white sm:text-3xl md:text-4xl"
        >
          {hero.headline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-4 max-w-xl text-base text-slate-400 md:text-lg"
        >
          {hero.subline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => scrollTo(hero.primaryCta.target)}
            className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {hero.primaryCta.label}
          </button>
          <button
            onClick={() => scrollTo(hero.secondaryCta.target)}
            className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {hero.secondaryCta.label}
          </button>
          <span className="font-script text-2xl text-slate-300">{hero.mutualsCta}</span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
