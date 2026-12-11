import { exploring } from "../../data/portfolio";
import { Reveal, Section } from "../ui/primitives";

export default function Exploring() {
  return (
    <Section id="exploring" title="Currently Exploring" intro="Areas I'm actively learning — interests in progress, not finished expertise.">
      <div className="grid gap-5 sm:grid-cols-2">
        {exploring.map((area, i) => (
          <Reveal key={area.title} delay={(i % 2) * 0.08}>
            <div className="h-full rounded-2xl border border-dashed border-line p-6 transition-colors hover:border-cyan/50 md:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold">{area.title}</h3>
                <span className="rounded-full bg-cyan/10 px-3 py-1 text-xs text-cyan">Learning</span>
              </div>
              <ul className="mt-5 space-y-2 text-muted">
                {area.items.map((it) => <li key={it} className="flex items-center gap-3"><span className="h-px w-4 bg-blue" />{it}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
