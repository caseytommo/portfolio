import { GraduationCap } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import { techs } from '@/data/content';

function TechIcon({ name, level, learning }: { name: string; level: string; learning: boolean }) {
  return (
    <div className="glass group flex flex-col items-center gap-2 p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-primary/40">
      <span className="font-mono text-2xl font-bold text-primary">{name.slice(0, 2)}</span>
      <span className="font-semibold text-ink">{name}</span>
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

export default function About() {
  return (
    <Section id="about">
      <Reveal>
        <SectionHeading kicker="About" title="About Me" />
      </Reveal>
      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <div className="glass space-y-4 p-8">
            <p className="leading-relaxed text-muted">
              I'm a beginner developer based in the UK, studying{' '}
              <span className="text-ink">GCSE Computer Science</span>. I got into programming
              because I enjoy making things, and even small scripts feel rewarding when they work.
            </p>
            <p className="leading-relaxed text-muted">
              Right now I work mainly with <span className="text-ink">Python</span>, and I'm
              learning <span className="text-ink">C#</span> as my secondary main language. I'm at the
              very start of my journey, so everything here is a work in progress. The projects I
              list are real things I'm building as I learn, not years of experience.
            </p>
            <p className="flex items-center gap-2 text-sm text-mint">
              <GraduationCap className="h-4 w-4" />
              Currently studying GCSE Computer Science
            </p>
          </div>
        </Reveal>
        <Reveal delay={150} className="md:col-span-2">
          <div className="grid grid-cols-2 gap-4">
            {techs.map((t) => (
              <TechIcon key={t.name} {...t} />
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
