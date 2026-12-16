import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Background from '@/components/Background';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Technologies from '@/components/sections/Technologies';
import Journey from '@/components/sections/Journey';
import Contact from '@/components/sections/Contact';

type Theme = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="relative min-h-screen bg-base">
      <Background />
      <Navbar theme={theme} onToggleTheme={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))} />
      <main className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
        <Hero />
        <About />
        <Projects />
        <Technologies />
        <Journey />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-primary/10 py-8 text-center text-xs text-muted">
        Built by caseytommo · UK · At the start of the journey
      </footer>
    </div>
  );
}
