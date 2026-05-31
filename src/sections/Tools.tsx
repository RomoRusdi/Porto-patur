import { motion } from "framer-motion";
import Section, { Reveal } from "../components/Section";
import LogoBadge from "../components/LogoBadge";
import { tools, skills } from "../data/content";

/** Tools & Skills — a grid of tool badges plus a row of skill chips. */
export default function Tools() {
  return (
    <Section
      id="tools"
      label="Tools"
      title="Tools & Skills"
      intro="The kit and capabilities behind the work — from motion design to camera and hosting."
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {tools.map((tool, i) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
          >
            <LogoBadge name={tool.name} logo={tool.logo} />
          </motion.div>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-accent/30 bg-accent/5 px-4 py-2 text-sm text-slate-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
