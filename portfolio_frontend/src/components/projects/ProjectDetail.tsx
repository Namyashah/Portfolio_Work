import { useEffect } from "react";
import { ArrowLeft, Info } from "lucide-react";
import { projects, type Project } from "../../data/portfolio";
import { scrollToId } from "../../hooks/navigation";
import { Tag } from "../ui/primitives";
import ProjectVisual from "./ProjectVisual";
import ProjectLinks from "./ProjectLinks";

export default function ProjectDetail({ project }: { project: Project }) {
  useEffect(() => { document.getElementById("root")?.scrollTo(0, 0); }, [project.slug]);
  const back = () => {
    window.location.hash = "";
    setTimeout(() => scrollToId("projects"), 420);
  };
  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];

  return (
    <main className="mx-auto max-w-5xl px-5 pb-24 pt-8">
      <button onClick={back} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:text-text">
        <ArrowLeft className="size-4" /> Back to projects
      </button>
      <p className="mt-10 font-mono text-sm text-cyan">{project.area}</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-6xl">{project.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-10 overflow-hidden rounded-2xl border border-line"><ProjectVisual project={project} tall /></div>

      <div className="mt-12 grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-10">
          <div>
            <h2 className="font-display text-2xl font-semibold">{project.highlightsLabel}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-xl border border-line bg-bg2 px-4 py-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />{h}
                </li>
              ))}
            </ul>
          </div>
          {project.extra && (
            <div>
              <h2 className="font-display text-2xl font-semibold">{project.extra.label}</h2>
              <div className="mt-5 flex flex-wrap gap-2">{project.extra.items.map((x) => <Tag key={x}>{x}</Tag>)}</div>
            </div>
          )}
          {project.note && (
            <div className="flex gap-3 rounded-xl border border-blue/40 bg-blue/10 p-5 text-sm leading-relaxed">
              <Info className="mt-0.5 size-4 shrink-0 text-cyan" /><p>{project.note}</p>
            </div>
          )}
        </div>
        <aside className="glass h-fit space-y-6 rounded-2xl p-6">
          <div>
            <h2 className="text-sm text-muted">Technologies</h2>
            <div className="mt-3 flex flex-wrap gap-2">{project.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </div>
          <div>
            <h2 className="text-sm text-muted">Links</h2>
            <div className="mt-3 flex flex-col gap-3"><ProjectLinks project={project} /></div>
          </div>
        </aside>
      </div>

      <a href={`#/project/${next.slug}`} className="mt-16 block rounded-2xl border border-line p-6 transition-colors hover:border-blue/50">
        <span className="text-sm text-muted">Next project</span>
        <span className="mt-1 block font-display text-2xl">{next.title}</span>
      </a>
    </main>
  );
}
