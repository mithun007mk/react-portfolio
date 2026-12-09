import React, { useEffect } from 'react';
import { X, Github, ExternalLink } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="project-cat mono">{project.category}</span>
            <h3 style={{ fontSize: '1.4rem' }}>{project.title}</h3>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <p style={{ color: 'var(--muted)', fontSize: '0.94rem', marginBottom: '1rem' }}>
          {project.description}
        </p>

        <h4 style={{ fontSize: '0.9rem', marginBottom: '0.35rem' }}>Problem Solved</h4>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          {project.problem}
        </p>

        <h4 style={{ fontSize: '0.9rem' }}>Key Highlights</h4>
        <ul>
          {project.highlights.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>

        <div className="pill-list" style={{ marginBottom: '1.5rem' }}>
          {project.tech.map((t) => (
            <span className="pill mono" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="btn-group">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            <Github size={16} /> Source Code
          </a>
          {project.demo && project.demo !== '#' && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <ExternalLink size={16} /> Live / Registry
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
