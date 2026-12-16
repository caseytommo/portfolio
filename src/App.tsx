import { Github, Mail, ExternalLink, Code2, Sparkles, GraduationCap } from 'lucide-react';
import { projects } from '@/data/projects';
import type { Project } from '@/data/projects';
import Background from '@/components/Background';
import Reveal from '@/components/Reveal';

const skills = {
  primary: ['Python'],
  learning: ['C#'],
  alsoUsed: ['Lua'],
};

const GITHUB_URL = 'https://github.com/caseytommo';
const EMAIL = 'mailto:caseytommo.dev@gmail.com';

function SectionHeading({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 className="mb-8 flex items-center gap-3 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-accent">
      {icon}
      {children}
    </h2>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-slate-700/60 bg-slate-800/40 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/50 hover:bg-slate-800/70">
      <h3 className="text-lg font-semibold text-ink transition-colors group-hover:text-accent">
        {project.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-600/60 bg-slate-900/60 px-3 py-1 font-mono text-xs text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>
      {(project.repoUrl || project.liveUrl) && (
        <div className="mt-5 flex gap-4 text-sm">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-accent hover:underline"
            >
              <Github className="h-4 w-4" /> Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-accent hover:underline"
            >
              <ExternalLink className="h-4 w-4" /> Live
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-base">
      <Background />
      <div className="relative mx-auto max-w-3xl px-6 sm:px-8">
        {/* Intro */}
        <header className="flex flex-col justify-center py-24 sm:py-32">
          <p className="animate-rise-in mb-3 font-mono text-sm text-accent" style={{ animationDelay: '0ms' }}>
            Hi, I'm
          </p>
          <h1
            className="animate-rise-in font-mono text-4xl font-bold tracking-tight text-ink sm:text-5xl"
            style={{ animationDelay: '120ms' }}
          >
            caseytommo
          </h1>
          <p
            className="animate-rise-in mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
            style={{ animationDelay: '240ms' }}
          >
            UK developer at the start of my journey, studying GCSE Computer Science. I work mainly
            with Python, script with Lua, and am learning C# as my second main language.
          </p>
          <div
            className="animate-rise-in mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent"
            style={{ animationDelay: '360ms' }}
          >
            <Sparkles className="h-4 w-4" />
            Studying GCSE Computer Science
          </div>
        </header>

        {/* Projects */}
        <section aria-label="Projects" className="py-12">
          <Reveal>
            <SectionHeading icon={<Code2 className="h-4 w-4" />}>Projects</SectionHeading>
            <p className="-mt-4 mb-8 text-sm text-slate-500">
              These are example entries — they'll be replaced with real projects soon.
            </p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={i * 120}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section aria-label="Skills" className="py-12">
          <Reveal>
            <SectionHeading icon={<GraduationCap className="h-4 w-4" />}>Skills</SectionHeading>
          </Reveal>
          <div className="space-y-4">
            <div className="flex flex-col gap-1 rounded-xl border border-slate-700/60 bg-slate-800/40 p-5 sm:flex-row sm:items-center sm:gap-6">
              <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-accent">
                Primary
              </span>
              <span className="text-ink">Python</span>
            </div>
            <div className="flex flex-col gap-1 rounded-xl border border-slate-700/60 bg-slate-800/40 p-5 sm:flex-row sm:items-center sm:gap-6">
              <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-accent">
                Learning
              </span>
              <span className="text-ink">C#</span>
            </div>
            <div className="flex flex-col gap-1 rounded-xl border border-slate-700/60 bg-slate-800/40 p-5 sm:flex-row sm:items-center sm:gap-6">
              <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-accent">
                Also used
              </span>
              <span className="text-ink">Lua</span>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section aria-label="Contact" className="py-12 pb-24">
          <Reveal>
            <SectionHeading icon={<Mail className="h-4 w-4" />}>Contact</SectionHeading>
          </Reveal>
          <Reveal delay={120}>
            <div className="flex flex-wrap gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700/60 bg-slate-800/40 px-5 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
            >
              <Github className="h-5 w-5" />
              GitHub
            </a>
            <a
              href={EMAIL}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700/60 bg-slate-800/40 px-5 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
            >
              <Mail className="h-5 w-5" />
              Email
            </a>
            </div>
          </Reveal>
        </section>

        <footer className="border-t border-slate-800 py-8 text-center text-xs text-slate-500">
          Built by caseytommo · UK
        </footer>
      </div>
    </div>
  );
}
