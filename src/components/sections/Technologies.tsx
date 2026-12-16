import Reveal from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import { techs } from '@/data/content';

function TechCard({ name, level, learning }: { name: string; level: string; learning: boolean }) {
  return (
    <div className="glass flex items-center justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 font-mono text-sm font-bold text-primary">
          {name.slice(0, 1)}
        </span>
        <span className="font-semibold text-ink">{name}</span>
      </div>
      <span
        className={`rounded-full border px-3 py-0.5 text-xs ${
          learning
            ? 'border-mint/40 bg-mint/10 text-mint'
            : 'border-primary/30 bg-primary/10 text-primary'
        }`}
      >
        {level}
      </span>
    </div>
  );
}

export default function Technologies() {
  return (
    <Section id="technologies">
      <Reveal>
        <SectionHeading kicker="Stack" title="Technologies" />
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {techs.map((t, i) => (
          <Reveal key={t.name} delay={i * 100}>
            <TechCard {...t} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
