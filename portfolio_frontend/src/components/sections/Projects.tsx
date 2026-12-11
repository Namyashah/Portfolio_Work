import { motion } from "motion/react";
import { projects } from "../../data/portfolio";
import { Reveal, Section, Tag } from "../ui/primitives";
import ProjectVisual from "../projects/ProjectVisual";
import ProjectLinks from "../projects/ProjectLinks";

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" intro="End-to-end work across NLP, computer vision and deep learning.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.08}>
            <motion.article whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="glass flex h-full flex-col overflow-hidden rounded-2xl transition-colors hover:border-blue/50">
              <ProjectVisual project={p} />
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                  <a href={`#/project/${p.slug}`} className="rounded-full bg-blue/15 px-4 py-2 text-sm font-medium text-cyan transition-colors hover:bg-blue/25">
                    View details
                  </a>
                  <div className="flex gap-4"><ProjectLinks project={p} /></div>
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
