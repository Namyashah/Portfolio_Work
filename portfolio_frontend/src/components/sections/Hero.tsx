import { lazy, Suspense, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Download, Mail } from "lucide-react";
import { profile } from "../../data/portfolio";
import { scrollToId } from "../../hooks/navigation";
import { btn } from "../ui/primitives";
import { GitHubIcon, LinkedInIcon } from "../ui/Icons";

const NeuralNetwork = lazy(() => import("../three/NeuralNetwork"));

function hasWebGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

const item = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };

export default function Hero() {
  const reduced = useReducedMotion() ?? false;
  const webgl = useMemo(hasWebGL, []);

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_72%_45%,rgba(40,123,255,0.16),transparent_60%)]" />
      {webgl ? (
        <div className="absolute inset-0 -z-10">
          <Suspense fallback={null}><NeuralNetwork reduced={reduced} /></Suspense>
        </div>
      ) : (
        <div className="grid-bg absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_70%)]" />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="pointer-events-none mx-auto w-full max-w-6xl px-5 pb-16 pt-28">
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }} className="max-w-2xl">
          <motion.p variants={item} className="font-mono text-xs tracking-[0.22em] text-cyan sm:text-sm">{profile.roleLine}</motion.p>
          <motion.h1 variants={item} className="mt-5 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
            NAMYA<br />SHAH
          </motion.h1>
          <motion.p variants={item} className="grad-text mt-7 font-display text-xl font-medium sm:text-2xl">“{profile.tagline}”</motion.p>
          <motion.p variants={item} className="mt-4 max-w-lg leading-relaxed text-muted">{profile.heroDescription}</motion.p>
          <motion.div variants={item} className="pointer-events-auto mt-9 flex flex-wrap gap-3">
            <button className={btn.primary} onClick={() => scrollToId("projects")}>Explore My Work</button>
            {/*<a className={btn.ghost} href={profile.resumeUrl} download><Download className="size-4" />Download Resume</a>*/}
            <button className={btn.ghost} onClick={() => scrollToId("contact")}><Mail className="size-4" />Contact Me</button>
          </motion.div>
          <motion.div variants={item} className="pointer-events-auto mt-8 flex gap-3">
            <a className={btn.icon} href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><GitHubIcon /></a>
            {profile.linkedin && (
              <a className={btn.icon} href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><LinkedInIcon /></a>
            )}
          </motion.div>
        </motion.div>
      </div>
      {webgl && <p className="pointer-events-none absolute bottom-6 right-5 hidden font-mono text-xs text-muted/70 md:block">Hover a node to trace its connections</p>}
    </section>
  );
}
