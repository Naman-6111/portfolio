import { useEffect } from 'react';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Projects from '../components/Projects.jsx';
import Skills from '../components/Skills.jsx';
import Journey from '../components/Journey.jsx';
import Contact from '../components/Contact.jsx';
import Footer from '../components/Footer.jsx';
import { registerVisit } from '../services/api.js';
import useReveal from '../hooks/useReveal.js';

export default function Home() {
  useReveal([]);
  useEffect(() => {
    // Count one visit per browser session (guard survives React StrictMode remounts).
    if (!sessionStorage.getItem('ng_visited')) {
      sessionStorage.setItem('ng_visited', '1');
      registerVisit().catch(() => {});
    }
  }, []);

  return (
    <>
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
