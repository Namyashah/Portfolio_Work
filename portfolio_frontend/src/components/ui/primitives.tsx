import { motion } from "motion/react";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5";
export const btn = {
  primary: `${base} bg-blue text-white shadow-[0_10px_30px_-10px_rgba(40,123,255,0.7)] hover:bg-[#3d89ff]`,
  ghost: `${base} border border-line bg-card/60 text-text hover:border-cyan/60`,
  icon: "inline-flex size-11 items-center justify-center rounded-full border border-line bg-card/60 text-muted transition-colors hover:border-cyan/60 hover:text-cyan",
};

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
          {intro && <p className="mt-4 max-w-2xl text-muted leading-relaxed">{intro}</p>}
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="rounded-md border border-line bg-bg2 px-2.5 py-1 font-mono text-xs text-muted">{children}</span>
);
