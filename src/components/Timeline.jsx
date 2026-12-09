import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Timeline() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow mono">03 / Journey</div>
          <h2 className="section-title">Experience & Education</h2>
        </div>

        <div className="timeline">
          {portfolioData.timeline.map((item, idx) => (
            <div className="timeline-item" key={idx}>
              <span className="timeline-dot" />
              <div className="timeline-period mono">{item.period}</div>
              <h3>{item.title}</h3>
              <div className="timeline-org">{item.org}</div>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
