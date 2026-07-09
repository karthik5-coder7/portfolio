import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Skills from "./components/Skills";
import SkillBars from "./components/SkillBars";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import Background from "./components/Background";
import Loder from "./components/Loder";
import FloatingContact from "./components/FloatingContact";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loder />;

  return (
    <>
      <Background />
      <ScrollProgress />
      <Navbar />

      <main className="w-full overflow-x-hidden">
        <Hero />
        <Stats />
        <About />
        <Skills />
        <SkillBars />
        <TechStack />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <FloatingContact />
      <BackToTop />
      <Footer />
    </>
  );
}
