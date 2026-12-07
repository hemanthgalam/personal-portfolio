import React from 'react';
import { PERSONAL_INFO } from '../constants';

export const NAV_LINKS = [
  { href: '#overview', label: '01. OVERVIEW' },
  { href: '#rd-index', label: '02. R&D INDEX' },
  { href: '#publications', label: '03. PUBLICATIONS' },
  { href: '#stack', label: '04. STACK' },
  { href: '#record', label: '05. RECORD' },
  { href: '#contact', label: '06. CONTACT' }
];

interface StatusBarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const StatusBar: React.FC<StatusBarProps> = ({ theme, onToggleTheme }) => (
  <header className="statusbar">
    <div className="container statusbar-inner">
      <a href="#overview" className="statusbar-id" aria-label={`${PERSONAL_INFO.name}, back to top`}>
        <span className="badge">[ID: RES-IND-01]</span>
        <span className="who">
          <strong>{PERSONAL_INFO.name}</strong>
          <span>{PERSONAL_INFO.role}</span>
        </span>
      </a>

      <nav className="statusbar-nav" aria-label="Sections">
        {NAV_LINKS.map(link => (
          <a key={link.href} href={link.href}>[{link.label}]</a>
        ))}
      </nav>

      <div className="statusbar-right">
        <span className="status" title="Availability">
          <span className="pulse" aria-hidden="true"></span>
          STATUS: {PERSONAL_INFO.status}
        </span>
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? '[ LIGHT ]' : '[ DARK ]'}
        </button>
      </div>
    </div>

    {/* Section links on smaller screens */}
    <nav className="subnav" aria-label="Sections">
      <div className="container">
        {NAV_LINKS.map(link => (
          <a key={link.href} href={link.href}>[{link.label}]</a>
        ))}
      </div>
    </nav>
  </header>
);

export default StatusBar;
