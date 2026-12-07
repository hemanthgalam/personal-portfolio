import React from 'react';
import { WORK_HISTORY, EDUCATION, ACHIEVEMENTS } from '../constants';

const Record: React.FC = () => (
  <section className="section" id="record" aria-labelledby="record-heading">
    <div className="container">
      <div className="section-head">
        <div>
          <span className="label">[05] RECORD</span>
          <h2 id="record-heading">Experience, education &amp; awards</h2>
        </div>
      </div>

      <h3 className="label subhead" style={{ marginTop: 0 }}>EXPERIENCE // MOST RECENT FIRST</h3>
      <ol className="hairline-grid">
        {WORK_HISTORY.map(job => (
          <li key={`${job.company}-${job.period}`} className="record-row">
            <div className="record-when">
              <span className="period">{job.period}</span>
              <span className="label">{job.location}</span>
            </div>
            <div>
              <h3>{job.role}</h3>
              <p className="record-org">{job.company}</p>
              <ul className="bullets">
                {job.description.map((line, idx) => <li key={idx}>{line}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="label subhead">EDUCATION</h3>
      <div className="hairline-grid two-col">
        {EDUCATION.map(edu => (
          <div key={edu.degree} className="panel">
            <span className="period mono accent" style={{ fontSize: 12, fontWeight: 700 }}>{edu.period}</span>
            <h3 style={{ fontSize: 18, marginTop: 6 }}>{edu.degree}</h3>
            <p className="record-org">{edu.institution}</p>
            {edu.details && (
              <ul className="bullets">
                {edu.details.map((line, idx) => <li key={idx}>{line}</li>)}
              </ul>
            )}
            {edu.note && <p className="label note">{edu.note}</p>}
          </div>
        ))}
      </div>

      <h3 className="label subhead">AWARDS</h3>
      <div className="hairline-grid two-col">
        {ACHIEVEMENTS.map(ach => (
          <div key={ach.event} className="panel">
            <span className="tag">{ach.title}</span>
            <h3 style={{ fontSize: 18, marginTop: 10 }}>{ach.event}</h3>
            <p className="label" style={{ marginTop: 4 }}>{ach.location}</p>
            <p style={{ marginTop: 10, color: 'var(--text-secondary)' }}>{ach.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Record;
