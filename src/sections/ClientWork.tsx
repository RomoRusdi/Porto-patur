import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "../components/Section";
import VideoPlayer from "../components/VideoPlayer";
import LogoBadge from "../components/LogoBadge";
import { clients, clientCategories, type ClientCategory } from "../data/content";

type Filter = "All" | ClientCategory;

/**
 * Client Work — filterable showcase of short-form (9:16) video work. Each card
 * has the client name, industry tag, description, and vertical videos framed in
 * phone mockups, plus an optional "View content" link.
 */
export default function ClientWork() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = clients.filter((c) => filter === "All" || c.category === filter);

  return (
    <Section
      id="clients"
      label="Client Work"
      title="Short-Form Video Showcase"
      intro="Vertical short-form content across industries. While at Ideatax I also hosted webinar series and talk shows as Master of Ceremony."
    >
      {/* Filter bar */}
      <div className="mb-10 flex flex-wrap gap-2">
        {clientCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              filter === cat
                ? "bg-accent text-white"
                : "border border-white/15 text-slate-400 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-8 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((client) => (
            <motion.article
              key={client.name}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="glass flex flex-col gap-5 p-6 sm:flex-row"
            >
              {/* Phone-framed vertical videos */}
              <div className="flex shrink-0 gap-3">
                {client.videos.map((v) => (
                  <VideoPlayer key={v.label} video={v} vertical />
                ))}
              </div>

              {/* Copy */}
              <div className="flex flex-col">
                <div className="mb-3 flex items-center gap-3">
                  <div className="w-16 shrink-0">
                    <LogoBadge name={client.name} logo={client.logo} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{client.name}</h3>
                    <span className="inline-block rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-accent">
                      {client.industry}
                    </span>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">{client.description}</p>
                {client.link && (
                  <a
                    href={client.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                  >
                    View content
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
