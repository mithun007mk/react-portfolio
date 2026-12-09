
import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function CommandPalette({ open, onClose, toggleTheme, onNotify, navigate }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  if (!open) return null;

  const actions = [
    { label: 'Page 1: Home (Overview)', run: () => navigate('home') },
    { label: 'Go to About & Stack', run: () => navigate('home', 'about') },
    { label: 'Go to Experience & Education', run: () => navigate('home', 'experience') },
    { label: 'Page 2: Projects & Contact', run: () => navigate('projects') },
    { label: 'Go to Contact Form', run: () => navigate('projects', 'contact') },
    { label: 'Toggle Dark / Light Theme', run: toggleTheme },
    {
      label: 'Copy Email Address',
      run: () => {
        navigator.clipboard.writeText(portfolioData.personal.email);
        onNotify('Email copied to clipboard');
      },
    },
    {
      label: 'Open GitHub Profile',
      run: () => window.open(portfolioData.personal.github, '_blank'),
    },
    {
      label: 'Open LinkedIn Profile',
      run: () => window.open(portfolioData.personal.linkedin, '_blank'),
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal"
        style={{ padding: 0, maxWidth: 480 }}
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          className="cmd-input"
          placeholder="Type a command or jump to page..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div style={{ padding: '1rem', color: 'var(--muted)', fontSize: '0.88rem' }}>
              No matching commands.
            </div>
          ) : (
            filtered.map((action, idx) => (
              <button
                key={idx}
                className="cmd-item"
                onClick={() => {
                  action.run();
                  onClose();
                }}
              >
                <span>{action.label}</span>
                <span className="kbd mono">Enter</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}