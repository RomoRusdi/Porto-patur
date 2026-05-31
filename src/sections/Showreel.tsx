import Section, { Reveal } from "../components/Section";
import VideoPlayer from "../components/VideoPlayer";
import { showreel } from "../data/content";

/** Showreel highlights — two hero pieces with large video placeholders. */
export default function Showreel() {
  return (
    <Section
      id="showreel"
      label="Showreel"
      title="Video Editing & Motion Graphics"
      intro="Two highlight pieces showcasing motion design, pacing, and visual storytelling."
    >
      <div className="grid gap-8 md:grid-cols-2">
        {showreel.map((video, i) => (
          <Reveal key={video.label} delay={i * 0.12}>
            <VideoPlayer video={video} />
            <p className="mt-4 text-lg font-medium text-white">{video.label}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
