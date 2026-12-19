import Reveal from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import { milestones } from '@/data/content';

export default function Journey() {
  return (
    <Section id="journey">
      <Reveal>
        <SectionHeading kicker="Progress" title="Development Journey" />
      </Reveal>
      <div>
        {milestones.map((m, i) => (
          <Reveal key={m.title} delay={i * 120}>
            <div className="relative flex gap-6 pb-10 last:pb-0 sm:gap-10">
              <p className="w-24 shrink-0 pt-0.5 text-right font-mono text-xs uppercase tracking-wider text-primary sm:w-32 sm:text-sm">
                {m.date}
              </p>
              <div className="relative flex flex-col items-center">
                {i < milestones.length - 1 && (
                  <span className="absolute top-4 bottom-0 w-px bg-primary/20" />
                )}
                <span className="relative z-10 mt-1 flex h-4 w-4 shrink-0 items-center justify-center">
                  <span className="absolute h-4 w-4 rounded-full bg-primary/20" />
                  <span className="relative h-2 w-2 rounded-full bg-primary" />
                </span>
              </div>
              <div className="pt-0">
                <h3 className="font-semibold text-ink">{m.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{m.detail}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
