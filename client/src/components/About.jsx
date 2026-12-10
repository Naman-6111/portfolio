const FACTS = [
  { label: 'Degree', value: 'B.Tech, Electrical Engineering' },
  { label: 'Institute', value: 'MANIT Bhopal (NIT Bhopal)' },
  { label: 'Batch', value: '2024 – 2028 · CGPA 9.17' },
  { label: 'Focus', value: 'MERN Stack · ML · GenAI / RAG' },
  { label: 'Problem solving', value: '1000+ problems solved' },
  { label: 'Location', value: 'India · Remote-friendly' },
];

export default function About() {
  return (
    <section id="about">
      <div className="reveal">
        <p className="eyebrow">About</p>
        <h2>Engineer who ships,<br />then makes it smarter.</h2>
      </div>
      <div className="about-grid">
        <div className="panel reveal">
          <p>
            I’m a third-year B.Tech student at{' '}
            <strong>Maulana Azad National Institute of Technology, Bhopal</strong>, working at the intersection of{' '}
            <strong>full-stack development (MERN)</strong> and <strong>applied machine learning</strong>.
          </p>
          <p>
            My projects follow one pattern: build a complete, production-style product first — payments, webhooks,
            dashboards, async queues — then add the intelligence layer on top, whether that’s a recommendation
            engine, a fraud-risk model, or retrieval-augmented generation over academic documents.
          </p>
          <p>
            Outside project work, I competed as an <strong>AlgoUniversity ATF 2025 National Finalist</strong>,
            advanced to <strong>Round 2 of Adobe Hackathon 2026</strong>, and served as an{' '}
            <strong>Event Manager for Kairos Club</strong>, helping run an internal hackathon for 100+ participants.
          </p>
          <a className="btn btn-ghost btn-sm" href="https://github.com/Naman-6111" target="_blank" rel="noopener noreferrer">
            See my GitHub ↗
          </a>
        </div>
        <div className="facts reveal">
          {FACTS.map((f) => (
            <div className="fact" key={f.label}>
              <small>{f.label}</small>
              <strong>{f.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
