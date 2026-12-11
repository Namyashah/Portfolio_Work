import type { Project } from "../../data/portfolio";

/** Real screenshot if provided; otherwise an abstract cover (never a fake screenshot). */
export default function ProjectVisual({ project, tall = false }: { project: Project; tall?: boolean }) {
  const h = tall ? "h-56 md:h-72" : "h-40";
  if (project.image) return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" className={`${h} w-full object-cover`} />;
  return (
    <div className={`${h} relative overflow-hidden bg-bg2`} aria-hidden="true">
      <div className="grid-bg absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -right-10 -top-16 size-56 rounded-full bg-blue/25 blur-3xl" />
      <div className="absolute bottom-4 left-5 font-mono text-xs text-cyan">{project.area}</div>
    </div>
  );
}
