import { ExternalLink } from "lucide-react";
import type { Project } from "../../data/portfolio";
import { GitHubIcon } from "../ui/Icons";

export default function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-cyan">
          {l.label === "GitHub" ? <GitHubIcon className="size-4" /> : <ExternalLink className="size-4" />}
          {l.label}
        </a>
      ))}
    </>
  );
}
