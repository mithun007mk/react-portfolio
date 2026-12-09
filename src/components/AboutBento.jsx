import React, { useEffect, useState } from 'react';
import { Clock, MapPin, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AboutBento() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow mono">01 / About & Stack</div>
          <h2 className="section-title">Engineering Focus</h2>
        </div>

        <div className="bento-grid">
          <div className="card bento-bio">
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.2rem' }}>
              Full-Stack Craft meets DevOps Discipline
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
              I build end-to-end web applications from relational and NoSQL database schemas
              to responsive React interfaces—then package them cleanly with multi-stage Docker
              builds, Nginx reverse proxies, and automated CI/CD pipelines.
            </p>
            <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>
              Alongside web engineering, I enjoy prototyping real-time AI/ML models and
              ESP32 hardware integrations that solve practical problems.
            </p>
          </div>

          <div className="card bento-meta">
            <div className="meta-stat">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)' }}>
                <MapPin size={16} /> Location
              </span>
              <strong>{portfolioData.personal.location}</strong>
            </div>
            <div className="meta-stat">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)' }}>
                <Clock size={16} /> Local Time
              </span>
              <strong className="mono">{time}</strong>
            </div>
            <div className="meta-stat">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)' }}>
                <Layers size={16} /> Core Stack
              </span>
              <strong>MERN • Java • Docker</strong>
            </div>
          </div>

          <div className="card bento-skills">
            <h3 style={{ fontSize: '1.15rem' }}>Technical Arsenal</h3>
            <div className="skill-groups">
              {portfolioData.skills.map((group) => (
                <div className="skill-group" key={group.category}>
                  <h4>{group.category}</h4>
                  <div className="pill-list">
                    {group.items.map((item) => (
                      <span className="pill mono" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
