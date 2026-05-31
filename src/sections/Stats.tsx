import { motion } from "framer-motion";
import Aurora from "../components/Aurora";
import { stats, type Stat } from "../data/content";
import { useCountUp } from "../hooks/useCountUp";

/** Impact band with animated counters that count up on scroll. */
export default function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-ink-900 py-16 md:py-20">
      <Aurora />
      <div className="container-x relative z-10">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const { value, ref } = useCountUp(stat.value, stat.from ?? 0);

  // Compact formatting for large numbers (e.g. 100,000+).
  const formatted = value.toLocaleString("en-US");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="text-center"
    >
      <p className="font-display text-4xl font-semibold text-white md:text-5xl">
        {stat.from !== undefined && (
          <span className="text-slate-500">{stat.from.toLocaleString("en-US")} </span>
        )}
        {stat.from !== undefined && <span className="text-accent">→ </span>}
        {stat.prefix}
        <span ref={ref}>{formatted}</span>
        {stat.suffix}
      </p>
      <p className="mx-auto mt-3 max-w-[14rem] text-sm leading-snug text-slate-400">{stat.label}</p>
    </motion.div>
  );
}
