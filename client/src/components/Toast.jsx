import { useEffect, useRef, useState } from 'react';

/** Listens for 'ng-toast' custom events (see services/api.js showToast). */
export default function Toast() {
  const [message, setMessage] = useState('');
  const [show, setShow] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      setMessage(e.detail || '');
      setShow(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setShow(false), 2800);
    };
    window.addEventListener('ng-toast', handler);
    return () => {
      window.removeEventListener('ng-toast', handler);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className={`toast ${show ? 'show' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
