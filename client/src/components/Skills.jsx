import { useEffect, useState } from 'react';
import { getSkills } from '../services/api.js';
import { skills as fallbackSkills } from '../data/fallbackData.js';
import { tiltProps } from '../utils/tilt.js';
import useReveal from '../hooks/useReveal.js';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'dev', label: 'Development' },
  { id: 'ml', label: 'ML & Data' },
  { id: 'core', label: 'CS Fundamentals' },
  { id: 'tools', label: 'Tools' },
];

export default function Skills() {
  const [skills, setSkills] = useState(fallbackSkills);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    let cancelled = false;
    getSkills()
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length) setSkills(data);
      })
      .catch(() => { /* keep fallback */ });
    return () => { cancelled = true; };
  }, []);

  useReveal([skills, filter]);

  return (
    <section id="skills">
      <div className="reveal">
        <p className="eyebrow">Technical skills</p>
        <h2>What I work with</h2>
        <p className="section-sub">
          Filter by area. Everything below is drawn directly from my résumé — no inflated percentages,
          just the toolkit I actually build with.
        </p>
      </div>
      <div className="skill-tabs reveal" role="tablist" aria-label="Skill categories">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={filter === t.id ? 'active' : ''}
            aria-selected={filter === t.id}
            onClick={() => setFilter(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="skills-grid">
        {skills
          .filter((s) => filter === 'all' || s.category === filter)
          .map((s) => (
            <div className="skill-card tilt reveal visible" key={s._id || s.title} {...tiltProps}>
              <div className="skill-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <div className="chips">
                {(s.items || []).map((item) => <span className="chip" key={item}>{item}</span>)}
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
