import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  login, fetchMessages, getProjects, getStats, createProject, deleteProject, showToast,
} from '../services/api.js';

export default function Admin() {
  const [token, setToken] = useState(() => localStorage.getItem('ng_admin_token') || '');
  const [email, setEmail] = useState('namanpaota2005@gmail.com');
  const [password, setPassword] = useState('');
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [newVisual, setNewVisual] = useState('shop');

  const loadAll = async () => {
    try {
      const [msgs, projs, st] = await Promise.all([fetchMessages(), getProjects(), getStats()]);
      setMessages(msgs);
      setProjects(projs);
      setStats(st);
    } catch {
      showToast('Session expired — please login again');
      localStorage.removeItem('ng_admin_token');
      setToken('');
    }
  };

  useEffect(() => { if (token) loadAll(); }, [token]);

  const onLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await login(email, password);
      localStorage.setItem('ng_admin_token', res.token);
      setToken(res.token);
      showToast('✓ Welcome back, Naman Garg');
    } catch (err) {
      showToast(err?.response?.data?.message || 'Login failed — is the server running?');
    }
  };

  const logout = () => {
    localStorage.removeItem('ng_admin_token');
    setToken('');
  };

  const onAddProject = async (e) => {
    e.preventDefault();
    try {
      await createProject({
        title: newTitle.trim(),
        category: 'MERN · Full-Stack',
        tagline: `A project by Naman Garg.`,
        highlights: ['Added from the admin panel — edit this text via the API.'],
        tech: ['React.js', 'Node.js'],
        metrics: [{ value: 'New', label: 'project by Naman Garg' }],
        visual: newVisual,
        order: projects.length + 1,
      });
      setNewTitle('');
      showToast('✓ Project added');
      loadAll();
    } catch {
      showToast('Could not add project (admin token/Fallback mode check)');
    }
  };

  const onDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await deleteProject(id);
      showToast('Project deleted');
      loadAll();
    } catch {
      showToast('Delete failed');
    }
  };

  if (!token) {
    return (
      <main className="admin-wrap">
        <p className="eyebrow">Admin</p>
        <h2 style={{ marginBottom: 20 }}>Naman Garg — Admin Login</h2>
        <form className="admin-card" onSubmit={onLogin} style={{ display: 'grid', gap: 14, maxWidth: 440 }}>
          <div>
            <label htmlFor="admEmail">Admin email</label>
            <input id="admEmail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label htmlFor="admPass">Password</label>
            <input id="admPass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="As set in server/.env ADMIN_PASSWORD" />
          </div>
          <button className="btn btn-primary" type="submit" style={{ justifyContent: 'center' }}>Login</button>
          <p className="form-note">Default (dev only): namanpaota2005@gmail.com / admin123 — change it in server/.env.</p>
          <Link to="/" style={{ color: 'var(--cyan)', fontSize: '.9rem' }}>← Back to portfolio</Link>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-wrap">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
        <div>
          <p className="eyebrow">Admin · Naman Garg</p>
          <h2>Dashboard</h2>
        </div>
        <span style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
          <Link className="btn btn-ghost btn-sm" to="/">View site</Link>
          <button className="btn btn-ghost btn-sm" onClick={logout}>Logout</button>
        </span>
      </div>

      {stats && (
        <div className="admin-card" style={{ marginTop: 22 }}>
          <span className="stat-pill">Visitors <b>{stats.visits}</b></span>
          <span className="stat-pill">Messages <b>{stats.messages}</b></span>
          <span className="stat-pill">Subscribers <b>{stats.subscribers}</b></span>
          <span className="stat-pill">Storage <b>{stats.storage}</b></span>
        </div>
      )}

      <div className="admin-card">
        <h3 style={{ marginBottom: 6 }}>Messages for Naman Garg ({messages.length})</h3>
        {messages.length === 0 && <p style={{ color: 'var(--muted)' }}>No messages yet — send one from the contact form.</p>}
        {messages.map((m) => (
          <div className="admin-msg" key={m._id}>
            <b>{m.name}</b> · {m.email} · {m.subject}
            <br />{m.message}
            <br /><small>{m.createdAt ? new Date(m.createdAt).toLocaleString() : ''}</small>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <h3 style={{ marginBottom: 14 }}>Projects ({projects.length})</h3>
        {projects.map((p) => (
          <div className="admin-msg" key={p._id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span><b>{p.title}</b> · {p.category}</span>
            <button className="danger-btn" style={{ marginLeft: 'auto' }} onClick={() => onDelete(p._id, p.title)}>Delete</button>
          </div>
        ))}
        <form onSubmit={onAddProject} style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
            placeholder="New project title"
            aria-label="New project title"
            style={{ flex: '1 1 200px', width: 'auto' }}
          />
          <select
            value={newVisual}
            onChange={(e) => setNewVisual(e.target.value)}
            aria-label="Project visual style"
            style={{ padding: '12px 14px', borderRadius: 12, border: '1px solid var(--line2)', background: '#0a1120', color: 'var(--text)' }}
          >
            <option value="shop">ShopSense style</option>
            <option value="pay">PayFlow style</option>
            <option value="chat">MANIT Chat style</option>
          </select>
          <button className="btn btn-primary btn-sm" type="submit">Add project</button>
        </form>
      </div>
    </main>
  );
}
