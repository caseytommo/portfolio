import { Github, ExternalLink } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import { projects } from '@/data/projects';
import type { Project } from '@/data/projects';

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="glass group flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-primary/40">
      <div className="flex h-32 items-center justify-center border-b border-primary/10 bg-primary/5 font-mono text-3xl font-bold text-primary/40 transition-colors group-hover:text-primary/60">
        {'</>'}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-ink transition-colors group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs text-mint"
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
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <Github className="h-4 w-4" /> Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <ExternalLink className="h-4 w-4" /> Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects">
      <Reveal>
        <SectionHeading kicker="Portfolio" title="Projects" />
      </Reveal>
      <Reveal>
        <p className="-mt-6 mb-10 text-sm text-muted">
          These are example entries — they'll be replaced with real projects as I build them.
        </p>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 120}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
