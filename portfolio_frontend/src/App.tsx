import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { projects } from "./data/portfolio";
import { useHashRoute } from "./hooks/navigation";
import { useStreamlit } from "./hooks/useStreamlit";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Exploring from "./components/sections/Exploring";
import Contact from "./components/sections/Contact";
import ProjectDetail from "./components/projects/ProjectDetail";

const page = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.35 } };

export default function App() {
  const { contactResult, send } = useStreamlit();
  const hash = useHashRoute();
  const slug = hash.startsWith("#/project/") ? decodeURIComponent(hash.slice(10)) : null;
  const project = projects.find((p) => p.slug === slug);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {project ? (
          <motion.div key={project.slug} {...page}><ProjectDetail project={project} /></motion.div>
        ) : (
          <motion.div key="home" {...page}>
            <Navbar />
            <main>
              <Hero /><About /><Skills /><Projects /><Exploring />
              <Contact result={contactResult} send={send} />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
