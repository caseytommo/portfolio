import { Github, Mail } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';

const GITHUB_URL = 'https://github.com/caseytommo';
const EMAIL = 'mailto:caseytommo.dev@gmail.com';

export default function Contact() {
  return (
    <Section id="contact">
      <Reveal>
        <SectionHeading kicker="Contact" title="Get In Touch" />
      </Reveal>
      <Reveal delay={120}>
        <div className="glass p-8 text-center sm:p-12">
          <p className="mx-auto max-w-md text-muted">
            Want to say hello, ask about a project, or connect? The easiest ways to reach me are
            below — I'm always happy to chat about code.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={EMAIL}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-primary/30 px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
          <p className="mt-6 font-mono text-xs text-muted">
            More social links coming soon — placeholders for now.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
