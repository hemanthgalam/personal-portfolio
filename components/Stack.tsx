import React from 'react';
import { SKILL_CATEGORIES } from '../constants';

const Stack: React.FC = () => (
  <section className="section" id="stack" aria-labelledby="stack-heading">
    <div className="container">
      <div className="section-head">
        <div>
          <span className="label">[04] STACK</span>
          <h2 id="stack-heading">Technical stack</h2>
        </div>
      </div>

      <div className="hairline-grid stack-grid">
        {SKILL_CATEGORIES.map((cat, idx) => (
          <div key={cat.category} className="stack-cell">
            <span className="label">
              <span className="accent">{String(idx + 1).padStart(2, '0')}</span> // {cat.category}
            </span>
            <ul className="chips">
              {cat.items.map(item => <li key={item} className="chip">{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Stack;
