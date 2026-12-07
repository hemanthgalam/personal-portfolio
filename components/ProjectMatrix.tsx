import React from 'react';
import { RESEARCH_PROJECTS, CATEGORY_LABELS, PIPELINE_STAGES } from '../constants';
import { Category, Stage } from '../types';
import { trackEvent } from '../utils/telemetry';

export type CategoryFilter = 'all' | Category;

interface ProjectMatrixProps {
  category: CategoryFilter;
  onCategoryChange: (value: CategoryFilter) => void;
  stage: Stage | null;
  onStageChange: (value: Stage | null) => void;
  onOpen: (id: string) => void;
}

const FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'ALL' },
  { value: 'research', label: CATEGORY_LABELS.research },
  { value: 'industrial', label: CATEGORY_LABELS.industrial },
  { value: 'edge', label: CATEGORY_LABELS.edge }
];

const ProjectMatrix: React.FC<ProjectMatrixProps> = ({ category, onCategoryChange, stage, onStageChange, onOpen }) => {
  const projects = RESEARCH_PROJECTS.filter(p =>
    (category === 'all' || p.categories.includes(category)) && (!stage || p.stages.includes(stage))
  );
  const activeStage = PIPELINE_STAGES.find(s => s.id === stage);

  return (
    <section className="section" id="rd-index" aria-labelledby="rd-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="label">[02] R&amp;D INDEX</span>
            <h2 id="rd-title">Selected research &amp; systems</h2>
            <p>Each entry lists its measured results and stack. Open a case study for the spec sheet, architecture and benchmark tables.</p>
          </div>
          <div className="filter-bar" role="group" aria-label="Filter projects by category">
            {FILTERS.map(f => (
              <button
                key={f.value}
                type="button"
                className="toggle"
                aria-pressed={category === f.value}
                onClick={() => {
                  onCategoryChange(f.value);
                  trackEvent('filter_category', { category: f.value });
                }}
              >
                [ {f.label} ]
              </button>
            ))}
          </div>
        </div>

        {activeStage && (
          <div className="active-stage">
            <span className="label">PIPELINE FILTER:</span>
            <span className="tag">{activeStage.index}. {activeStage.title}</span>
            <button type="button" className="btn btn-small" onClick={() => onStageChange(null)}>[ CLEAR ]</button>
          </div>
        )}

        <p className="visually-hidden" aria-live="polite">{projects.length} projects shown</p>

        {projects.length === 0 ? (
          <p className="empty">NO ENTRIES MATCH THIS FILTER COMBINATION.</p>
        ) : (
          <div className="project-grid">
            {projects.map(p => (
              <article key={p.id} className="card" aria-labelledby={`${p.id}-title`}>
                <div className="card-top">
                  <span className="card-id">[{p.id}]</span>
                  <span className="tag">{p.domain}</span>
                </div>
                <div>
                  <h3 id={`${p.id}-title`}>{p.title}</h3>
                  <p className="label card-context">{p.context}</p>
                </div>
                <p className="card-abstract">{p.abstract}</p>
                <div className="kpi-row">
                  {p.kpis.map(k => (
                    <span key={k.value + k.label} className="kpi"><strong>{k.value}</strong><span>{k.label}</span></span>
                  ))}
                </div>
                <p className="spec-line"><span className="k">HW / STACK:</span> {p.stack}</p>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn btn-small btn-primary"
                    onClick={() => {
                      onOpen(p.id);
                      trackEvent('open_case_study', { project: p.id });
                    }}
                  >
                    [ -&gt; CASE STUDY ]
                  </button>
                  {p.links.preprint && (
                    <a className="btn btn-small" href={p.links.preprint.url} target="_blank" rel="noopener noreferrer"
                       onClick={() => trackEvent('click_preprint', { project: p.id })}>[ PREPRINT ]</a>
                  )}
                  {p.links.live && (
                    <a className="btn btn-small" href={p.links.live.url} target="_blank" rel="noopener noreferrer"
                       onClick={() => trackEvent('click_project_live', { project: p.id })}>[ LIVE ]</a>
                  )}
                  {p.links.code && (
                    <a className="btn btn-small" href={p.links.code.url} target="_blank" rel="noopener noreferrer"
                       onClick={() => trackEvent('click_project_code', { project: p.id })}>[ CODE ]</a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectMatrix;
