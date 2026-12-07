import React, { useState } from 'react';
import { PERSONAL_INFO, HERO_METRICS, PIPELINE_STAGES, RESEARCH_PROJECTS } from '../constants';
import { Stage } from '../types';
import { trackEvent } from '../utils/telemetry';

interface HeroProps {
  activeStage: Stage | null;
  onStageChange: (stage: Stage | null) => void;
}

const Hero: React.FC<HeroProps> = ({ activeStage, onStageChange }) => {
  const [hoverStage, setHoverStage] = useState<Stage | null>(null);
  const shownStage = PIPELINE_STAGES.find(s => s.id === (hoverStage ?? activeStage));
  const stageProjects = shownStage ? RESEARCH_PROJECTS.filter(p => p.stages.includes(shownStage.id)) : [];

  return (
    <section className="hero" id="overview" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-meta">
          <span className="label">[01] SYSTEM OVERVIEW</span>
          <span className="label">LOC: {PERSONAL_INFO.location.toUpperCase()}</span>
          <span className="label">EXP: 5+ YRS PRODUCTION · 2 YRS APPLIED RESEARCH</span>
        </div>

        <h1 id="hero-title">{PERSONAL_INFO.headline}</h1>
        <p className="hero-name">{PERSONAL_INFO.name} — {PERSONAL_INFO.tagline}.</p>
        <p className="hero-summary">{PERSONAL_INFO.summary}</p>

        <div className="hero-actions">
          <a href="#rd-index" className="btn btn-primary">[ VIEW SELECTED R&amp;D ]</a>
          {PERSONAL_INFO.cvUrl && (
            <a href={PERSONAL_INFO.cvUrl} className="btn" target="_blank" rel="noopener noreferrer"
               onClick={() => trackEvent('click_cv', { context: 'hero' })}>[ CV.PDF ]</a>
          )}
          {PERSONAL_INFO.scholarUrl && (
            <a href={PERSONAL_INFO.scholarUrl} className="btn" target="_blank" rel="noopener noreferrer"
               onClick={() => trackEvent('click_scholar', { context: 'hero' })}>[ SCHOLAR ]</a>
          )}
          <a href={PERSONAL_INFO.github} className="btn" target="_blank" rel="noopener noreferrer"
             onClick={() => trackEvent('click_github', { context: 'hero' })}>[ GITHUB ]</a>
          <a href={PERSONAL_INFO.linkedin} className="btn" target="_blank" rel="noopener noreferrer"
             onClick={() => trackEvent('click_linkedin', { context: 'hero' })}>[ LINKEDIN ]</a>
        </div>

        <div className="hairline-grid overview-grid">
          {/* Interactive system pipeline */}
          <div className="panel">
            <div className="panel-head">
              <span className="label">SYSTEM PIPELINE</span>
              <span className="label">SELECT A STAGE TO FILTER R&amp;D</span>
            </div>

            <div className="pipeline" onMouseLeave={() => setHoverStage(null)}>
              {PIPELINE_STAGES.map((stage, idx) => (
                <React.Fragment key={stage.id}>
                  {idx > 0 && <span className="link-line" aria-hidden="true"></span>}
                  <button
                    type="button"
                    className="stage"
                    aria-pressed={activeStage === stage.id}
                    onMouseEnter={() => setHoverStage(stage.id)}
                    onFocus={() => setHoverStage(stage.id)}
                    onBlur={() => setHoverStage(null)}
                    onClick={() => {
                      const next = activeStage === stage.id ? null : stage.id;
                      onStageChange(next);
                      if (next) trackEvent('filter_stage', { stage: next });
                    }}
                  >
                    <span className="label">{stage.index}.</span>
                    <strong>{stage.title}</strong>
                    <small>{RESEARCH_PROJECTS.filter(p => p.stages.includes(stage.id)).length} PROJECTS</small>
                  </button>
                </React.Fragment>
              ))}
            </div>

            <div className="readout" aria-live="polite">
              {shownStage ? (
                <>
                  <p><span className="k">STAGE&gt;</span> {shownStage.index}. {shownStage.title}{activeStage === shownStage.id ? ' [FILTER ACTIVE]' : ''}</p>
                  <p><span className="k">SCOPE&gt;</span> {shownStage.summary}</p>
                  <p><span className="k">TOOLS&gt;</span> {shownStage.tools}</p>
                  <p><span className="k">WORK&gt;</span> {stageProjects.map(p => p.id).join(' · ')}</p>
                </>
              ) : (
                <>
                  <p><span className="k">STAGE&gt;</span> NONE SELECTED</p>
                  <p><span className="k">HINT&gt;</span> Hover or select a stage to read its scope and filter the R&amp;D index below.</p>
                </>
              )}
            </div>
          </div>

          {/* 2x2 benchmark telemetry grid */}
          <div className="panel">
            <div className="panel-head">
              <span className="label">BENCHMARK TELEMETRY</span>
              <span className="label">SOURCE: CV</span>
            </div>
            <div className="hairline-grid metrics-grid">
              {HERO_METRICS.map(metric => (
                <div key={metric.label} className="metric">
                  <span className="label">{metric.label}</span>
                  <div className="metric-value">{metric.value}<span>{metric.unit}</span></div>
                  <p>{metric.source}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
