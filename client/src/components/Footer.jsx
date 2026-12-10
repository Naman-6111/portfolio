import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStats, subscribe, showToast } from '../services/api.js';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getStats().then(setStats).catch(() => setStats(null));
  }, []);

  const onSubscribe = async (e) => {
    e.preventDefault();
    try {
      await subscribe(email);
      showToast('✓ Subscribed — welcome aboard from Naman Garg');
      setEmail('');
    } catch (err) {
      showToast(err?.response?.data?.message || 'Could not subscribe right now');
    }
  };

  return (
    <footer>
      <Link className="logo" to="/">
        <span className="logo-mark">NG</span>
        <span>Naman Garg</span>
      </Link>
      <p>Built with React, Three.js, Node.js, Express &amp; MongoDB · MANIT Bhopal ’28 · CGPA 9.17</p>

      <form onSubmit={onSubscribe} style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', margin: '18px auto 6px', maxWidth: 480 }}>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email for project updates from Naman Garg"
          aria-label="Email for newsletter subscription"
          style={{ flex: '1 1 240px', width: 'auto' }}
        />
        <button className="btn btn-primary btn-sm" type="submit">Subscribe</button>
      </form>

      {stats && (
        <p style={{ marginTop: 8 }}>
          <span className="stat-pill">Visitors <b>{stats.visits}</b></span>
          <span className="stat-pill">Messages <b>{stats.messages}</b></span>
          <span className="stat-pill">Subscribers <b>{stats.subscribers}</b></span>
          <span className="stat-pill">Storage <b>{stats.storage === 'mongodb' ? 'MongoDB' : 'Memory (start MongoDB)'}</b></span>
        </p>
      )}

      <p>
        © {new Date().getFullYear()} Naman Garg ·{' '}
        <Link to="/admin" style={{ color: 'var(--cyan)' }}>Admin</Link> ·{' '}
        <a href="#home" style={{ color: 'var(--cyan)' }}>Back to top ↑</a>
      </p>
    </footer>
  );
}
