import Section, { Reveal } from "../components/Section";
import ImageMedia from "../components/ImageMedia";
import { about } from "../data/content";

/** About / Biography — intro paragraph beside a profile photo placeholder. */
export default function About() {
  return (
    <Section id="about" label="About" title="Biography">
      <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="mx-auto max-w-xs">
            <ImageMedia image={about.photo} aspect="aspect-[3/4]" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-lg leading-relaxed text-slate-300 md:text-xl">{about.paragraph}</p>
        </Reveal>
      </div>
    </Section>
  );
}
