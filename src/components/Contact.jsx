import React, { useState } from 'react';
import { Copy, Check, Send, Github, Box, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact({ onNotify }) {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    onNotify('Email copied to clipboard');
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      onNotify('Please fill out all fields');
      return;
    }
    setForm({ name: '', email: '', message: '' });
    onNotify('Message sent! Thanks for reaching out.');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow mono">04 / Contact</div>
          <h2 className="section-title">Let's Build Something</h2>
        </div>

        <div className="contact-grid">
          <div className="card">
            <h3 style={{ marginBottom: '0.65rem' }}>Get in Touch</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.94rem', marginBottom: '1.5rem' }}>
              Open to full-stack internships, freelance builds, and DevOps collaborations.
              Drop a message or copy my email directly.
            </p>

            <button className="btn btn-secondary" onClick={copyEmail}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span className="mono">{personal.email}</span>
            </button>

            <div className="social-row">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href={personal.dockerhub}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
              >
                <Box size={16} /> Docker Hub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>

          <form className="card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                className="form-control"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={4}
                className="form-control"
                placeholder="Tell me about your project or role..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              <Send size={16} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
