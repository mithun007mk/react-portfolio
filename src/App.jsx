
import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutBento from './components/AboutBento';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import CommandPalette from './components/CommandPalette';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-theme') || 'dark'
  );
  const [page, setPage] = useState('home');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = (targetPage, sectionId) => {
    setPage(targetPage);
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  return (
    <>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        openPalette={() => setPaletteOpen(true)}
        page={page}
        navigate={navigate}
      />

      <main>
        {page === 'home' ? (
          <>
            <Hero onViewProjects={() => navigate('projects')} />
            <AboutBento />
            <Timeline />
          </>
        ) : (
          <>
            <Projects />
            <Contact onNotify={showToast} />
          </>
        )}
      </main>

      <footer>
        <div className="container">
          Built with React & Vite • {portfolioData.personal.name} © {new Date().getFullYear()}
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        toggleTheme={toggleTheme}
        onNotify={showToast}
        navigate={navigate}
      />

      {toast && (
        <div className="toast">
          <CheckCircle2 size={16} color="var(--emerald)" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}