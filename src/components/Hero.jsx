
import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import TerminalWidget from './TerminalWidget';

export default function Hero({ onViewProjects }) {
  const { personal } = portfolioData;

  return (
    <section id="top" className="container hero">
      <div>
        <div className="status-pill">
          <span className="pulse-dot" />
          <span>{personal.availability}</span>
        </div>

        <h1>{personal.headline}</h1>
        <p className="hero-sub">{personal.subheadline}</p>

        <div className="btn-group">
          <button onClick={onViewProjects} className="btn btn-primary">
            View Projects <ArrowRight size={16} />
          </button>
          <a href={personal.resumeUrl} className="btn btn-secondary">
            <Download size={16} /> Resume
          </a>
        </div>
      </div>

      <TerminalWidget />
    </section>
  );
}