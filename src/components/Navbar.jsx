
import React from 'react';
import { Moon, Sun, Command } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ theme, toggleTheme, openPalette, page, navigate }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button onClick={() => navigate('home')} className="brand">
          <span className="brand-dot" />
          <span>{portfolioData.personal.name}.dev</span>
        </button>

        <nav className="nav-links" aria-label="Primary" style={{ display: 'flex', gap: '0.6rem' }}>
          <button
            className={`tab-btn ${page === 'home' ? 'active' : ''}`}
            onClick={() => navigate('home')}
          >
            Home
          </button>
          <button
            className={`tab-btn ${page === 'projects' ? 'active' : ''}`}
            onClick={() => navigate('projects')}
          >
            Projects & Contact
          </button>
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={openPalette}
            aria-label="Open command palette"
          >
            <Command size={15} />
            <span className="kbd mono">Ctrl K</span>
          </button>

          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}