import Nav from "./components/Nav";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Stats from "./sections/Stats";
import Tools from "./sections/Tools";
import Experience from "./sections/Experience";
import CaseStudy from "./sections/CaseStudy";
import Shoots from "./sections/Shoots";
import Showreel from "./sections/Showreel";
import ClientWork from "./sections/ClientWork";
import Contact from "./sections/Contact";

/**
 * Page composition. Sections render in the order defined in the brief:
 * Hero → About → Stats → Tools → Experience → Case Study → Photography →
 * Showreel → Client Work → Contact.
 */
export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Stats />
        <Tools />
        <Experience />
        <CaseStudy />
        <Shoots />
        <Showreel />
        <ClientWork />
      </main>
      <Contact />
    </>
  );
}
