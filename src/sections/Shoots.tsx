import Section from "../components/Section";
import Gallery from "../components/Gallery";
import { shoots } from "../data/content";

/** Event & Professional Shoot — photo gallery with lightbox. */
export default function Shoots() {
  return (
    <Section
      id="shoots"
      label="Photography"
      title="Event & Professional Shoot"
      intro="Selected stills from events, webinars, hosting, and professional shoots. Click any photo to view it larger."
    >
      <Gallery images={shoots} />
    </Section>
  );
}
