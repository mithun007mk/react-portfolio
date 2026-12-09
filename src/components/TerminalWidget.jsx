
import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

const COMMAND_OUTPUTS = {
  whoami: `${portfolioData.personal.name} — ${portfolioData.personal.role}\nLocation: ${portfolioData.personal.location}`,
  skills: 'MERN Stack • Java Spring Boot • MySQL • MongoDB • Docker • Nginx • GitHub Actions',
  'docker ps': `CONTAINER     IMAGE                       STATUS         PORTS\nweb-app       mithun2008/my-demo:v2.0     Up 2 hours     0.0.0.0:80->80/tcp`,
  contact: `Email:  ${portfolioData.personal.email}\nGitHub: ${portfolioData.personal.github}`,
};

export default function TerminalWidget() {
  const [history, setHistory] = useState([
    { cmd: 'whoami', out: COMMAND_OUTPUTS.whoami },
    { cmd: 'docker ps', out: COMMAND_OUTPUTS['docker ps'] },
  ]);

  const runCommand = (cmd) => {
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    setHistory((prev) => [...prev, { cmd, out: COMMAND_OUTPUTS[cmd] }]);
  };

  return (
    <div className="terminal-card">
      <div className="terminal-top">
        <div className="traffic-lights">
          <span />
          <span />
          <span />
        </div>
        <span className="mono">mithun@wsl — bash</span>
      </div>

      <div className="terminal-body mono">
        {history.length === 0 ? (
          <div style={{ color: '#64748b' }}>Terminal cleared. Click a command below.</div>
        ) : (
          history.map((item, idx) => (
            <div className="term-line" key={idx}>
              <div>
                <span className="term-prompt">mithun@dev:~$</span>{' '}
                <span className="term-cmd">{item.cmd}</span>
              </div>
              <div className="term-out">{item.out}</div>
            </div>
          ))
        )}
      </div>

      <div className="terminal-chips">
        {['whoami', 'skills', 'docker ps', 'contact', 'clear'].map((cmd) => (
          <button
            key={cmd}
            className="term-chip"
            onClick={() => runCommand(cmd)}
          >
            $ {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}