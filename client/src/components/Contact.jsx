import { useState } from 'react';
import { sendMessage, showToast } from '../services/api.js';

const EMAIL = 'namanpaota2005@gmail.com';

const GITHUB_ICON = (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const copyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(`✓ Email copied: ${EMAIL}`);
    } catch {
      showToast(EMAIL);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await sendMessage(form);
      showToast('✓ Message sent to Naman Garg — thank you!');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      // Backend unreachable — fall back to opening the visitor's mail app.
      const detail = err?.response?.data?.message;
      if (detail) {
        showToast(detail);
      } else {
        showToast('Server unreachable — opening your email app instead');
        const href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;
        window.location.href = href;
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact">
      <div className="reveal">
        <p className="eyebrow">Contact</p>
        <h2>Let’s build something</h2>
        <p className="section-sub">Internship, collaboration, or just a good problem to talk through — my inbox is open.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-links reveal">
          <a className="c-link" href={`mailto:${EMAIL}`}>
            <span className="ic">✉</span>
            <span><small>Email</small><strong>{EMAIL}</strong></span>
            <button type="button" className="copy-btn" onClick={copyEmail} aria-label="Copy Naman Garg's email address">Copy</button>
          </a>
          <a className="c-link" href="tel:+916378224340">
            <span className="ic">☎</span>
            <span><small>Phone</small><strong>+91 63782 24340</strong></span>
          </a>
          <a className="c-link" href="https://github.com/Naman-6111" target="_blank" rel="noopener noreferrer">
            <span className="ic">{GITHUB_ICON}</span>
            <span><small>GitHub</small><strong>github.com/Naman-6111</strong></span>
          </a>
          <a className="c-link" href="https://www.linkedin.com/in/naman-garg-18440234a" target="_blank" rel="noopener noreferrer">
            <span className="ic">in</span>
            <span><small>LinkedIn</small><strong>linkedin.com/in/naman-garg-18440234a</strong></span>
          </a>
          <a className="btn btn-primary" href="/Naman_Garg_Resume.pdf" download style={{ justifyContent: 'center' }}>
            Download my résumé (PDF)
          </a>
        </div>

        <form className="panel reveal" onSubmit={onSubmit}>
          <div>
            <label htmlFor="cfName">Your name</label>
            <input id="cfName" value={form.name} onChange={set('name')} required autoComplete="name" placeholder="Jane Smith" />
          </div>
          <div>
            <label htmlFor="cfEmail">Your email</label>
            <input id="cfEmail" type="email" value={form.email} onChange={set('email')} required autoComplete="email" placeholder="jane@example.com" />
          </div>
          <div>
            <label htmlFor="cfSubject">Subject</label>
            <input id="cfSubject" value={form.subject} onChange={set('subject')} required placeholder="Internship opportunity" />
          </div>
          <div>
            <label htmlFor="cfMsg">Message</label>
            <textarea id="cfMsg" value={form.message} onChange={set('message')} required placeholder="Hi Naman Garg, I liked your MANIT Chat project and…" />
          </div>
          <button className="btn btn-primary" type="submit" disabled={sending} style={{ justifyContent: 'center' }}>
            {sending ? 'Sending…' : 'Send message'}
          </button>
          <p className="form-note">Saved securely via the Express + MongoDB API. If the server is offline, your mail app opens instead.</p>
        </form>
      </div>
    </section>
  );
}
