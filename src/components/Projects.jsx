import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

const CATEGORIES = ['All', 'Full-Stack', 'DevOps', 'AI / IoT'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const visibleProjects =
    filter === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow mono">02 / Selected Work</div>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div className="filter-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`tab-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="card project-card"
              onClick={() => setSelected(project)}
            >
              <div>
                <span className="project-cat mono">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.tagline}</p>
                <div className="pill-list">
                  {project.tech.slice(0, 4).map((t) => (
                    <span className="pill mono" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-footer">
                <span>View Architecture</span>
                <ArrowUpRight size={16} />
              </div>
            </article>
          ))}
        </div>

        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}
