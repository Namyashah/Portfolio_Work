import { experience } from "../../data/portfolio";
import { Reveal, Section } from "../ui/primitives";

export default function Experience() {
  return (
    <Section id="experience" title="Experience and education">
      <ol className="relative ml-2 border-l border-line">
        {experience.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.05}>
            <li className="relative pb-12 pl-8 last:pb-0">
              <span className="absolute -left-[7.5px] top-1.5 size-3.5 rounded-full border-2 border-cyan bg-bg" />
              <p className="font-mono text-xs text-muted">{e.period}</p>
              <h3 className="mt-1 font-display text-xl font-semibold md:text-2xl">{e.title}</h3>
              <p className="mt-1 text-muted">{e.org}</p>
              {e.placeholder && <span className="mt-3 inline-block rounded-md border border-dashed border-line px-2.5 py-1 text-xs text-muted">Details coming soon</span>}
              {e.details.length > 0 && (
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted">{e.details.map((d) => <li key={d}>{d}</li>)}</ul>
              )}
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
