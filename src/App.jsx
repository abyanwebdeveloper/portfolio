import { useEffect } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Services from './components/Services.jsx';
import Process from './components/Process.jsx';
import Footer from './components/Footer.jsx';
import NotFound from './components/NotFound.jsx';

// Jika halaman dibuka dengan hash (mis. /#kontak), gulir ke bagian tersebut
// setelah komponen selesai dirender.
function useInitialHashScroll() {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash || hash === '#') return undefined;

    const id = decodeURIComponent(hash.slice(1));
    const frame = requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
}

export default function App() {
  useInitialHashScroll();

  const path = window.location.pathname;
  const isHome = path === '/' || path === '/index.html';

  if (!isHome) return <NotFound />;

  return (
    <>
      <a className="skip" href="#konten">
        Skip to main content
      </a>
      <Nav />
      <Hero />
      <main className="w" id="konten">
        <About />
        <Projects />
        <Skills />
        <Services />
        <Process />
      </main>
      <Footer />
    </>
  );
}
