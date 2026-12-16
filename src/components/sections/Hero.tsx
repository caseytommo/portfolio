import { useEffect, useState } from 'react';
import { FolderCode, Send } from 'lucide-react';
import Reveal from '@/components/Reveal';

const PHRASES = ['learning to code.', 'building small projects.', 'studying GCSE Computer Science.'];

function useTyping() {
  const [text, setText] = useState('');
  useEffect(() => {
    let phrase = 0;
    let char = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = PHRASES[phrase];
      if (!deleting) {
        char++;
        setText(current.slice(0, char));
        if (char === current.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
        timer = setTimeout(tick, 70);
      } else {
        char--;
        setText(current.slice(0, char));
        if (char === 0) {
          deleting = false;
          phrase = (phrase + 1) % PHRASES.length;
          timer = setTimeout(tick, 400);
          return;
        }
        timer = setTimeout(tick, 35);
      }
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, []);
  return text;
}

export default function Hero() {
  const typed = useTyping();

  return (
    <section id="home" className="flex min-h-screen flex-col justify-center py-24">
      <div className="animate-rise-in mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm text-mint">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
        </span>
        Currently learning &amp; building
      </div>

      <h1
        className="animate-rise-in text-4xl font-bold tracking-tight text-ink sm:text-6xl"
        style={{ animationDelay: '120ms' }}
      >
        Hey, I'm caseytommo.
      </h1>

      <p
        className="animate-rise-in mt-5 font-mono text-lg text-primary sm:text-2xl"
        style={{ animationDelay: '240ms' }}
      >
        Aspiring Developer | Python &amp; C#
      </p>

      <p
        className="animate-rise-in mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        style={{ animationDelay: '360ms' }}
      >
        I'm{' '}
        <span className="typing-caret font-mono text-mint">{typed}</span>
      </p>

      <div
        className="animate-rise-in mt-10 flex flex-wrap gap-4"
        style={{ animationDelay: '480ms' }}
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25"
        >
          <FolderCode className="h-4 w-4" />
          View My Projects
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-lg border border-primary/30 px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
        >
          <Send className="h-4 w-4" />
          Get In Touch
        </a>
      </div>
    </section>
  );
}
