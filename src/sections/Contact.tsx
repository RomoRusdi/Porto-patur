import Aurora from "../components/Aurora";
import { Reveal } from "../components/Section";
import { site, socials } from "../data/content";

/** Contact / Footer — closing CTA, contact details, socials, and CV link. */
export default function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/10 bg-navy-fade pt-24">
      <Aurora />
      <div className="container-x relative z-10">
        <Reveal>
          <p className="section-label">Contact</p>
          <h2 className="display-title mt-1 max-w-2xl">
            Let's create <span className="font-script text-accent">something</span>.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-slate-400">
            Open to collaborations, freelance projects, and full-time opportunities in video editing,
            motion graphics, and UI/UX design.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${site.email}`}
              className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {site.email}
            </a>
            <a
              href={`https://wa.me/${site.phoneRaw}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              WhatsApp {site.phone}
            </a>
            {/* Downloadable CV/PDF — drop your file at public/assets/cv.pdf */}
            <a
              href={site.cvUrl}
              download
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Download CV
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-5 py-2 text-sm text-slate-300 transition hover:border-accent/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>

        {/* Footer bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 sm:flex-row">
          <div className="flex flex-col items-center leading-none sm:items-start">
            <span className="font-script text-2xl text-white">{site.name}</span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-accent">{site.tagline}</span>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {site.name}. {site.role}.
          </p>
        </div>
      </div>
    </footer>
  );
}
