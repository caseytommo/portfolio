import { Code2 } from 'lucide-react';

export default function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2 font-mono text-sm font-semibold text-ink">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
        <Code2 className="h-4 w-4" />
      </span>
      caseytommo
    </a>
  );
}
