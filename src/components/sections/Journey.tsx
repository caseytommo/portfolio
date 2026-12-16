import Reveal from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import { milestones } from '@/data/content';

export default function Journey() {
  return (
    <Section id="journey">
      <Reveal>
        <SectionHeading kicker="Progress" title="Development Journey" />
      </Reveal>
      <div className="relative ml-3 border-l-2 border-primary/20 pl-8">
        {milestones.map((m, i) => (
          <Reveal key={m.title} delay={i * 120}>
            <div className="relative pb-10 last:pb-0">
              <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center">
                <span className="absolute h-5 w-5 rounded-full bg-primary/20" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <p className="font-mono text-xs uppercase tracking-wider text-primary">{m.date}</p>
              <h3 className="mt-1 font-semibold text-ink">{m.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{m.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
