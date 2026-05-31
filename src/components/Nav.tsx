import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, site } from "../data/content";

/**
 * Sticky animated navigation. Becomes a solid glassy bar after scrolling,
 * highlights the active section via IntersectionObserver, and collapses into a
 * keyboard-accessible mobile menu.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  // Solidify the bar after a little scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track the active section for nav highlighting.
  useEffect(() => {
    const ids = navLinks.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-white/10 bg-ink-950/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        {/* Logo + tagline */}
        <button onClick={() => go("hero")} className="flex flex-col leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
          <span className="font-script text-2xl text-white">Fatur</span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent">{site.tagline}</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => go(link.id)}
                className={`rounded-full px-3 py-2 text-sm transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active === link.id ? "text-white" : "text-slate-400"
                }`}
              >
                {link.label}
                {active === link.id && (
                  <motion.span layoutId="nav-underline" className="mx-auto mt-0.5 block h-0.5 w-4 rounded-full bg-accent" />
                )}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => go("contact")}
              className="ml-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Get in touch
            </button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {menuOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-md lg:hidden"
          >
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => go(link.id)}
                  className={`block w-full px-6 py-3 text-left text-sm transition hover:bg-white/5 ${
                    active === link.id ? "text-accent" : "text-slate-300"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
