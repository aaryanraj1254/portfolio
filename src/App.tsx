import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrueStakeCaseStudy from "@/components/TrueStakeCaseStudy";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

export default function App() {
  return (
    <>
      <CustomCursor />
      <a
        href="#truestake"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="top">
        <Hero />
        <TrueStakeCaseStudy />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
