import React from 'react';
import { PUBLICATIONS } from '../constants';
import { trackEvent } from '../utils/telemetry';
import CopyButton from './CopyButton';

const Publications: React.FC = () => (
  <section className="section" id="publications" aria-labelledby="pub-heading">
    <div className="container">
      <div className="section-head">
        <div>
          <span className="label">[03] PUBLICATIONS</span>
          <h2 id="pub-heading">Publications</h2>
        </div>
      </div>

      {PUBLICATIONS.map(pub => (
        <article key={pub.key} className="hairline-grid pub">
          <div className="panel">
            <span className="tag">{pub.venue}</span>
            <h3 className="pub-title">{pub.title}</h3>
            <p className="pub-authors">{pub.authors}</p>
            <div className="hero-actions" style={{ marginTop: 20 }}>
              <a
                className="btn"
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_publication', { doi: pub.doi })}
              >
                [ DOI: {pub.doi} ]
              </a>
              <CopyButton text={pub.bibtex} label="COPY BIBTEX" eventName="copy_bibtex" />
            </div>
          </div>
          <div className="panel">
            <span className="label">BIBTEX</span>
            <pre className="bibtex" style={{ marginTop: 10 }}>{pub.bibtex}</pre>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Publications;
