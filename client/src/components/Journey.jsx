import { tiltProps } from '../utils/tilt.js';

const ACHIEVEMENTS = [
  { icon: '🏆', title: 'AlgoUniversity ATF 2025', text: 'National Finalist' },
  { icon: '💻', title: 'Adobe Hackathon 2026', text: 'Advanced to Round 2' },
  { icon: '⭐', title: 'JEE Advanced', text: 'Qualified' },
  { icon: '🧮', title: '1000+ Problems', text: 'LeetCode · Codeforces · Coding Ninjas' },
];

export default function Journey() {
  return (
    <section id="journey">
      <div className="reveal">
        <p className="eyebrow">Journey</p>
        <h2>Education, responsibility<br />&amp; recognition</h2>
      </div>
      <div className="journey">
        <div className="tl reveal">
          <span className="tl-date">2024 — 2028</span>
          <h3>MANIT Bhopal — B.Tech, Electrical Engineering</h3>
          <p>
            Maulana Azad National Institute of Technology, Bhopal. Current CGPA{' '}
            <strong style={{ color: 'var(--text)' }}>9.17</strong>.
          </p>
        </div>
        <div className="tl reveal">
          <span className="tl-date">Kairos Club</span>
          <h3>Event Manager — Internal Hackathon</h3>
          <p>Position of responsibility in the Kairos Club:</p>
          <ul>
            <li>
              Assisted in organising and managing the internal hackathon, supporting{' '}
              <strong style={{ color: 'var(--text)' }}>100+ teams and participants</strong>.
            </li>
            <li>Coordinated event logistics, registration, and scheduling to ensure smooth execution.</li>
          </ul>
        </div>
        <div className="tl reveal">
          <span className="tl-date">Competitive · 1000+ problems</span>
          <h3>AlgoUniversity ATF 2025 — National Finalist</h3>
          <p>Reached the national finals, alongside 1000+ solved problems across LeetCode, Codeforces, and Coding Ninjas.</p>
        </div>
      </div>

      <div className="ach-grid" style={{ marginTop: 26 }}>
        {ACHIEVEMENTS.map((a) => (
          <div className="ach tilt reveal" key={a.title} {...tiltProps}>
            <div className="ic">{a.icon}</div>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
