import { motion } from "framer-motion";
import Section, { Reveal } from "../components/Section";
import Gallery from "../components/Gallery";
import { caseStudy } from "../data/content";

/**
 * Featured UI/UX case study — Ideatax. The standout, long-form section:
 * overview, problem, role, design process, steps, research, timeline, and
 * takeaways, with desktop mockup placeholders.
 */
export default function CaseStudy() {
  return (
    <Section
      id="case-study"
      label="Case Study"
      title={
        <>
          {caseStudy.title}
          <span className="ml-3 align-middle text-base font-normal text-accent">{caseStudy.discipline}</span>
        </>
      }
    >
      {/* Overview / Problem / Role */}
      <div className="grid gap-6 lg:grid-cols-3">
        <InfoCard title="Overview" delay={0}>
          {caseStudy.overview}{" "}
          <a
            href={caseStudy.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-accent underline-offset-2 hover:underline"
          >
            {caseStudy.liveUrl}
          </a>
        </InfoCard>
        <InfoCard title="Problem" delay={0.1}>
          {caseStudy.problem}
        </InfoCard>
        <InfoCard title="My Role" delay={0.2}>
          {caseStudy.role}
        </InfoCard>
      </div>

      {/* Desktop mockups */}
      <Reveal>
        <div className="mt-12">
          <Gallery
            images={caseStudy.mockups}
            columns="grid-cols-1 md:grid-cols-3"
            aspect="aspect-video"
          />
        </div>
      </Reveal>

      {/* Design process — 4 phases */}
      <Reveal>
        <h3 className="mt-16 mb-6 text-xl font-semibold text-white">Design Process</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {caseStudy.process.map((p, i) => (
            <motion.div
              key={p.phase}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass relative p-5"
            >
              <span className="font-display text-3xl font-semibold text-accent/40">0{i + 1}</span>
              <h4 className="mt-2 font-semibold text-white">{p.phase}</h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </Reveal>

      {/* Steps */}
      <Reveal>
        <h3 className="mt-16 mb-6 text-xl font-semibold text-white">Process Steps</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {caseStudy.steps.map((s, i) => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
                {i + 1}
              </span>
              <div>
                <h4 className="font-semibold text-white">{s.step}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Competitive analysis + user research */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <InfoCard title="Competitive Analysis" delay={0}>
          {caseStudy.competitiveAnalysis}
        </InfoCard>
        <InfoCard title="User Research" delay={0.1}>
          {caseStudy.userResearch}
        </InfoCard>
      </div>

      {/* Timeline */}
      <Reveal>
        <h3 className="mt-16 mb-2 text-xl font-semibold text-white">Timeline</h3>
        <p className="mb-6 max-w-3xl text-sm leading-relaxed text-slate-400">{caseStudy.timeline.note}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {caseStudy.timeline.weeks.map((w, i) => (
            <motion.div
              key={w.week}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="rounded-xl border border-white/10 bg-gradient-to-b from-navy-glow/15 to-transparent p-4 text-center"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">{w.week}</p>
              <p className="mt-2 text-sm text-white">{w.focus}</p>
            </motion.div>
          ))}
        </div>
      </Reveal>

      {/* Conclusion */}
      <Reveal>
        <div className="mt-16 rounded-2xl border border-accent/20 bg-accent/[0.04] p-8 md:p-10">
          <p className="section-label mb-3 text-2xl">Conclusion & What I Learned</p>
          <p className="max-w-4xl text-base leading-relaxed text-slate-300 md:text-lg">{caseStudy.conclusion}</p>
        </div>
      </Reveal>
    </Section>
  );
}

function InfoCard({
  title,
  children,
  delay,
}: {
  title: string;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay }}
      className="glass h-full p-6"
    >
      <h3 className="mb-3 font-semibold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-400">{children}</p>
    </motion.div>
  );
}
