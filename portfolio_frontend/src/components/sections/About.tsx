import { about, profile } from "../../data/portfolio";
import { Reveal, Section } from "../ui/primitives";

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
          {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <p className="text-text">{profile.description}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="divide-y divide-line border-y border-line">
            {profile.positioning.map((role) => (
              <li key={role} className="group flex items-center justify-between py-5">
                <span className="font-display text-xl transition-colors group-hover:text-cyan">{role}</span>
                <span className="size-2 rounded-full bg-blue transition-transform group-hover:scale-150" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
