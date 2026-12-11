import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { skills } from "../../data/portfolio";
import { Reveal, Section } from "../ui/primitives";

export default function Skills() {
  const [active, setActive] = useState(0);
  const current = skills[active];
  return (
    <Section id="skills" title="Technical skills" intro="Grouped by discipline. Pick a category to see the tools and techniques I work with.">
      <Reveal className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <div role="tablist" aria-label="Skill categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:px-0">
          {skills.map((s, i) => (
            <button
              key={s.category}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`flex shrink-0 items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${i === active ? "border-blue/60 bg-card text-text" : "border-line text-muted hover:text-text"}`}
            >
              {s.category}
              <span className="font-mono text-xs text-muted">{s.items.length}</span>
            </button>
          ))}
        </div>
        <div role="tabpanel" className="glass min-h-[300px] rounded-2xl p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={current.category} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <h3 className="font-display text-2xl font-semibold">{current.category}</h3>
              <ul className="mt-6 flex flex-wrap gap-3">
                {current.items.map((skill, i) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="rounded-xl border border-line bg-bg2 px-4 py-2.5 text-sm transition-colors hover:border-cyan/60 hover:text-cyan"
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}
