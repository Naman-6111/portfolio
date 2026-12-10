import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const bar = document.getElementById('progress');
      if (bar) bar.style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
      let current = '';
      document.querySelectorAll('main section[id]').forEach((s) => {
        if (s.getBoundingClientRect().top <= 160) current = s.id;
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const go = (hash) => (e) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 80);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div id="progress" aria-hidden="true" />
      <header>
        <div className="header-in">
          <Link className="logo" to="/" aria-label="Naman Garg home">
            <span className="logo-mark">NG</span>
            <span>
              Naman Garg<small>Software Engineer</small>
            </span>
          </Link>
          <button
            id="menuBtn"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? '✕' : '☰'}
          </button>
          <nav id="nav" className={open ? 'open' : ''} aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={go(l.href)}
                className={active === l.href.slice(1) ? 'active' : undefined}
              >
                {l.label}
              </a>
            ))}
            <Link to="/admin" onClick={() => setOpen(false)} style={{ marginLeft: 8 }}>
              Admin
            </Link>
            <a
              className="btn btn-primary btn-sm"
              href="/Naman_Garg_Resume.pdf"
              download
              style={{ marginLeft: 8 }}
            >
              Download Résumé
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
