import { useEffect, useMemo, useState } from 'react';
import { getProjects } from '../services/api.js';
import { projects as fallbackProjects } from '../data/fallbackData.js';
import ProjectVisual, { PeopleDefs } from './ProjectVisuals.jsx';
import { tiltProps } from '../utils/tilt.js';
import useReveal from '../hooks/useReveal.js';

const FILTERS = ['All', 'MERN', 'ML', 'GenAI'];

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [filter, setFilter] = useState('All');
  const [fromApi, setFromApi] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getProjects()
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length) {
          setProjects(data);
          setFromApi(true);
        }
      })
      .catch(() => { /* offline / API down — keep résumé fallback data */ });
    return () => { cancelled = true; };
  }, []);

  useReveal([projects, filter]);

  const visible = useMemo(() => {
    const sorted = [...projects].sort((a, b) => (a.order || 0) - (b.order || 0));
    if (filter === 'All') return sorted;
    return sorted.filter((p) =>
      `${p.category} ${(p.tech || []).join(' ')}`.toLowerCase().includes(filter.toLowerCase()));
  }, [projects, filter]);

  return (
    <section id="projects">
      <div className="reveal">
        <p className="eyebrow">Selected work</p>
        <h2>Projects</h2>
        <p className="section-sub">
          Three end-to-end systems — each one pairs a real product surface (checkout, payments, chat) with a
          measurable ML or reliability improvement. Hover a card to feel the depth.
          {fromApi ? ' Loaded live from the MongoDB-backed API.' : ''}
        </p>
      </div>

      <div className="skill-tabs proj-filter reveal" role="tablist" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={filter === f ? 'active' : ''}
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="projects">
        <PeopleDefs />
        {visible.map((p) => (
          <article className="project tilt reveal" key={p._id || p.title} {...tiltProps}>
            <div className="project-visual" aria-hidden="true">
              <ProjectVisual visual={p.visual} />
            </div>
            <div className="project-body">
              <span className="project-tag">{p.category}</span>
              <h3>{p.title}</h3>
              <p className="project-lead">{p.tagline}</p>
              <ul>
                {(p.highlights || []).map((h) => <li key={h.slice(0, 40)}>{h}</li>)}
              </ul>
              <div className="tags">
                {(p.tech || []).map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
              <div className="metric-strip">
                {(p.metrics || []).map((m) => (
                  <span className="metric" key={m.label}><b>{m.value}</b> {m.label}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
        {visible.length === 0 && (
          <p style={{ color: 'var(--muted)' }}>No projects match this filter yet.</p>
        )}
      </div>
    </section>
  );
}
