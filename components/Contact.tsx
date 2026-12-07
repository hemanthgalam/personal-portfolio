import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { trackEvent } from '../utils/telemetry';

const Contact: React.FC = () => {
  const links = [
    { label: 'EMAIL', value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}`, event: 'click_email', external: false },
    { label: 'GITHUB', value: PERSONAL_INFO.githubLabel, href: PERSONAL_INFO.github, event: 'click_github', external: true },
    { label: 'LINKEDIN', value: PERSONAL_INFO.linkedinLabel, href: PERSONAL_INFO.linkedin, event: 'click_linkedin', external: true }
  ];

  return (
    <>
      <section className="section" id="contact" aria-labelledby="contact-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="label">[06] CONTACT</span>
              <h2 id="contact-heading">Contact</h2>
            </div>
          </div>

          <div className="hairline-grid contact-grid">
            {links.map(link => (
              <a
                key={link.label}
                className="contact-cell"
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                onClick={() => trackEvent(link.event, { context: 'contact_section' })}
              >
                <span className="label">{link.label}</span>
                <span className="value">{link.value}</span>
              </a>
            ))}
            <div className="contact-cell">
              <span className="label">LOCATION · LANGUAGES</span>
              <span className="value">{PERSONAL_INFO.location}</span>
              {PERSONAL_INFO.languages.map(lang => <span key={lang} className="value" style={{ fontSize: 12 }}>{lang}</span>)}
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.name.toUpperCase()}</span>
          <span>[ID: RES-IND-01] // END OF SHEET</span>
        </div>
      </footer>
    </>
  );
};

export default Contact;
