import React, { useEffect, useRef } from 'react';
import { RESEARCH_PROJECTS, PUBLICATIONS, CATEGORY_LABELS, PIPELINE_STAGES } from '../constants';
import CopyButton from './CopyButton';

interface CaseStudyProps {
  projectId: string;
  onClose: () => void;
}

const CaseStudy: React.FC<CaseStudyProps> = ({ projectId, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const project = RESEARCH_PROJECTS.find(p => p.id === projectId);
  const publication = project?.bibtexKey ? PUBLICATIONS.find(pub => pub.key === project.bibtexKey) : undefined;

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      previousFocus?.focus();
    };
  }, [onClose]);

  // Start each spec sheet at the top when switching between projects
  useEffect(() => { scrollRef.current?.scrollTo(0, 0); }, [projectId]);

  if (!project) return null;
  const cs = project.caseStudy;
  let section = 0;
  const nextIndex = () => String(++section).padStart(2, '0');

  return (
    <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-labelledby="sheet-title" ref={scrollRef}>
      <div className="sheet-bar">
        <div className="container">
          <span className="label">TECHNICAL SPEC SHEET // [{project.id}]</span>
          <button ref={closeRef} type="button" className="btn btn-small" onClick={onClose}>[ ESC · CLOSE ]</button>
        </div>
      </div>

      <div className="container">
        <header className="sheet-head">
          <div className="hero-meta" style={{ marginBottom: 0 }}>
            <span className="tag">{project.domain}</span>
            {project.categories.map(c => <span key={c} className="tag">{CATEGORY_LABELS[c]}</span>)}
            <span className="label">{project.context}</span>
          </div>
          <h2 id="sheet-title">{project.title}</h2>
          <p className="hero-summary">{project.abstract}</p>
          <div className="kpi-row" style={{ marginTop: 16 }}>
            {project.kpis.map(k => (
              <span key={k.value + k.label} className="kpi"><strong>{k.value}</strong><span>{k.label}</span></span>
            ))}
          </div>
        </header>

        <div className="sheet-body">
          <div className="sheet-main">
            <section className="block" aria-labelledby="cs-problem">
              <div className="block-head"><h3 id="cs-problem" className="label">{nextIndex()}. PROBLEM &amp; MOTIVATION</h3></div>
              <div className="block-body">
                {cs.problem.map((para, idx) => <p key={idx}>{para}</p>)}
              </div>
            </section>

            <section className="block" aria-labelledby="cs-arch">
              <div className="block-head"><h3 id="cs-arch" className="label">{nextIndex()}. SYSTEM ARCHITECTURE</h3></div>
              <div className="block-body">
                <ol className="flow">
                  {cs.architecture.map((node, idx) => (
                    <React.Fragment key={node.title}>
                      {idx > 0 && <li className="flow-arrow" aria-hidden="true"></li>}
                      <li className="flow-node">
                        <span className="label">S{idx + 1}</span>
                        <strong>{node.title}</strong>
                        <span>{node.detail}</span>
                      </li>
                    </React.Fragment>
                  ))}
                </ol>
              </div>
            </section>

            {cs.benchmarks.length > 0 && (
              <section className="block" aria-labelledby="cs-bench">
                <div className="block-head"><h3 id="cs-bench" className="label">{nextIndex()}. QUANTITATIVE BENCHMARKS</h3></div>
                <div className="block-body">
                  {cs.benchmarks.map(table => (
                    <div key={table.caption} className="table-wrap">
                      <table>
                        <caption>{table.caption}</caption>
                        <thead>
                          <tr>{table.columns.map(col => <th key={col} scope="col">{col}</th>)}</tr>
                        </thead>
                        <tbody>
                          {table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className={table.optimalRow === rIdx ? 'optimal' : undefined}>
                              {row.map((cell, cIdx) => <td key={cIdx}>{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="sheet-aside" aria-label="Specifications">
            <section className="block">
              <div className="block-head"><h3 className="label">SPEC SHEET</h3></div>
              <div className="table-wrap">
                <table className="spec-table">
                  <tbody>
                    {cs.spec.map(row => (
                      <tr key={row.key}><th scope="row">{row.key}</th><td>{row.value}</td></tr>
                    ))}
                    <tr>
                      <th scope="row">PIPELINE</th>
                      <td>{project.stages.map(s => PIPELINE_STAGES.find(st => st.id === s)?.title).join(' · ')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="block">
              <div className="block-head"><h3 className="label">ARTIFACTS</h3></div>
              <div className="block-body artifacts">
                {publication && (
                  <>
                    <CopyButton text={publication.bibtex} label="COPY BIBTEX" eventName="copy_bibtex" />
                    <pre className="bibtex">{publication.bibtex}</pre>
                  </>
                )}
                {project.links.preprint && (
                  <a className="btn" href={project.links.preprint.url} target="_blank" rel="noopener noreferrer">[ PREPRINT · DOI ]</a>
                )}
                {project.links.live && (
                  <a className="btn" href={project.links.live.url} target="_blank" rel="noopener noreferrer">[ LIVE ]</a>
                )}
                {project.links.code && (
                  <a className="btn" href={project.links.code.url} target="_blank" rel="noopener noreferrer">[ CODE ]</a>
                )}
                {!publication && !project.links.preprint && !project.links.live && !project.links.code && (
                  <p className="label">NO PUBLIC ARTIFACTS (WORK DONE IN EMPLOYMENT OR STUDY).</p>
                )}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CaseStudy;
