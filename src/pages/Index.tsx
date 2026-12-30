import Assistant from "@/components/ai-assistant/Launcher";
import Navbar from "@/components/Navbar";
import Hero from "@/components/HeroSection";
import About from "@/components/AboutSection";
import Skills from "@/components/SkillsSection";
import Experience from "@/components/ExperienceSection";
import Projects from "@/components/ProjectsSection";
import Education from "@/components/EducationSection";
import Contact from "@/components/ContactSection";
import Capabilities from "@/components/Capabilities";
export default function Index() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Capabilities />
        <Education />
      </main>
      <Contact />
      <Assistant />
    </>
  );
}
