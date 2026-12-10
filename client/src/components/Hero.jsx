import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { tiltProps } from '../utils/tilt.js';

const ROLES = ['Full-Stack Developer (MERN)', 'ML Engineer', 'GenAI / RAG Builder', 'Problem Solver · 1000+'];

const STATS = [
  { count: 9.17, decimals: 2, suffix: '', label: 'CGPA at MANIT Bhopal, B.Tech Electrical Engineering (2024–2028)' },
  { count: 1000, decimals: 0, suffix: '+', label: 'Problems solved on LeetCode, Codeforces & Coding Ninjas' },
  { count: 70, decimals: 0, suffix: '%', label: 'API token reduction in MANIT Chat via strict top-k context optimisation' },
  { count: 1, decimals: 0, prefix: '<', suffix: 's', label: 'User-facing response latency for the deployed FastAPI RAG backend' },
];

const GITHUB_ICON = (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

export default function Hero() {
  const canvasRef = useRef(null);
  const typedRef = useRef(null);
  const statsRef = useRef(null);

  /* ---------- Three.js hero scene ---------- */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 9;

    const group = new THREE.Group();
    scene.add(group);

    const ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.1, 1),
      new THREE.MeshBasicMaterial({ color: 0x8b7cff, wireframe: true, transparent: true, opacity: 0.38 })
    );
    group.add(ico);
    const ico2 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 0),
      new THREE.MeshBasicMaterial({ color: 0x38e1ff, wireframe: true, transparent: true, opacity: 0.55 })
    );
    group.add(ico2);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.1, 0.015, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0x38e1ff, transparent: true, opacity: 0.35 })
    );
    ring.rotation.x = Math.PI / 2.4;
    group.add(ring);

    const N = 700;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const points = new THREE.Points(pGeo, new THREE.PointsMaterial({
      color: 0x9db4ff, size: 0.035, transparent: true, opacity: 0.75, sizeAttenuation: true,
    }));
    scene.add(points);

    let mx = 0; let my = 0; let tx = 0; let ty = 0;
    const onMouse = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse, { passive: true });

    const resize = () => {
      const w = canvas.clientWidth; const h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const shift = camera.aspect > 1.05 ? 2.6 : 0;
      ico.position.x = shift; ico2.position.x = shift; ring.position.x = shift;
      const s = camera.aspect > 1.05 ? 1 : 0.72;
      ico.scale.setScalar(s); ico2.scale.setScalar(s); ring.scale.setScalar(s);
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    let running = true;
    const onVis = () => { running = !document.hidden; };
    document.addEventListener('visibilitychange', onVis);

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!running) return;
      const t = Date.now() * 0.001;
      tx += (mx - tx) * 0.045; ty += (my - ty) * 0.045;
      ico.rotation.x = t * 0.18 + ty * 0.35;
      ico.rotation.y = t * 0.24 + tx * 0.4;
      ico2.rotation.x = -t * 0.3; ico2.rotation.y = t * 0.36;
      ring.rotation.z = t * 0.12;
      points.rotation.y = t * 0.02 + tx * 0.06;
      points.rotation.x = ty * 0.04;
      group.position.y = Math.sin(t * 0.8) * 0.12;
      camera.position.x = tx * 0.7; camera.position.y = -ty * 0.5;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    if (reduced) {
      ico.rotation.set(0.4, 0.6, 0);
      ico2.rotation.set(0.2, -0.4, 0);
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      pGeo.dispose();
      renderer.dispose();
    };
  }, []);

  /* ---------- typed roles ---------- */
  useEffect(() => {
    const el = typedRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = ROLES[0];
      return undefined;
    }
    let ri = 0; let ci = 0; let deleting = false; let timer;
    const tick = () => {
      const word = ROLES[ri];
      ci += deleting ? -1 : 1;
      el.textContent = word.slice(0, ci);
      let delay = deleting ? 38 : 72;
      if (!deleting && ci === word.length) { delay = 1600; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % ROLES.length; delay = 320; }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, []);

  /* ---------- animated counters ---------- */
  useEffect(() => {
    const wrap = statsRef.current;
    if (!wrap) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || '0', 10);
      if (reduced) { el.textContent = target.toFixed(dec); return; }
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / 1400, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(dec);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const els = wrap.querySelectorAll('[data-count]');
    if (!('IntersectionObserver' in window)) { els.forEach(animateCount); return undefined; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { animateCount(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="hero" id="home">
      <canvas id="heroCanvas" ref={canvasRef} aria-hidden="true" />
      <div className="hero-in">
        <div>
          <span className="hero-badge">
            <span className="dot" /> Open to Software Engineering opportunities · 2028 graduating
          </span>
          <h1>
            Hi, I’m <span className="grad">Naman Garg</span>
          </h1>
          <p className="role-line">
            I build as a <span className="typed" ref={typedRef} /><span className="caret" aria-hidden="true" />
          </p>
          <p className="hero-desc">
            B.Tech student in Electrical Engineering at <strong style={{ color: 'var(--text)' }}>MANIT Bhopal</strong> (CGPA 9.17)
            crafting full-stack products and machine-learning systems — from Stripe-powered e-commerce to a hybrid
            RAG assistant that answers in under a second.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#projects">View my projects ↓</a>
            <a className="btn btn-ghost" href="#contact">Let’s talk</a>
          </div>
          <div className="socials">
            <a href="https://github.com/Naman-6111" target="_blank" rel="noopener noreferrer" aria-label="Naman Garg on GitHub" title="GitHub">{GITHUB_ICON}</a>
            <a href="https://www.linkedin.com/in/naman-garg-18440234a" target="_blank" rel="noopener noreferrer" aria-label="Naman Garg on LinkedIn" title="LinkedIn">in</a>
            <a href="mailto:namanpaota2005@gmail.com" aria-label="Email Naman Garg" title="Email">✉</a>
            <a href="tel:+916378224340" aria-label="Call Naman Garg" title="Phone">☎</a>
          </div>
        </div>
        <div className="hero-stats" ref={statsRef} aria-label="Highlights">
          {STATS.map((s) => (
            <div className="stat tilt" key={s.label} {...tiltProps}>
              <b>
                {s.prefix || ''}<span data-count={s.count} data-decimals={s.decimals}>0</span>{s.suffix || ''}
              </b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="scroll-hint" aria-hidden="true">Scroll</div>
    </section>
  );
}
