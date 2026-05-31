import { motion } from "framer-motion";
import Section, { Reveal } from "../components/Section";
import LogoBadge from "../components/LogoBadge";
import { brands, roles, education } from "../data/content";

/** Experience — brand logo wall, role highlights, and an education block. */
export default function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      title="Brands & Background"
      intro="Trusted by brands across AI tech, e-commerce, healthcare, sports, and corporate consulting."
    >
      {/* Logo wall */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {brands.map((brand, i) => (
          <motion.div
            key={brand.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: (i % 5) * 0.05 }}
          >
            <LogoBadge name={brand.name} logo={brand.logo} />
          </motion.div>
        ))}
      </div>

      {/* Roles */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {roles.map((role, i) => (
          <Reveal key={role.title} delay={i * 0.1}>
            <div className="glass h-full p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-white">{role.title}</h3>
                <span className="shrink-0 rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-accent">
                  {role.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-slate-300">{role.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{role.note}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Education */}
      <Reveal delay={0.15}>
        <div className="mt-14">
          <p className="section-label mb-5 text-2xl md:text-3xl">Education</p>
          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.school}
                className="flex flex-col gap-1 border-l-2 border-accent/40 pl-5 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h4 className="font-semibold text-white">{edu.school}</h4>
                  <p className="text-sm text-slate-400">{edu.program}</p>
                </div>
                <span className="text-sm text-slate-500">{edu.period}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
