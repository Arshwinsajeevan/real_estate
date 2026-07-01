import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import FeaturedProjects from './sections/FeaturedProjects';
import About from './sections/About';
import Team from './sections/Team';
import Presence from './sections/Presence';
import Firms from './sections/Firms';
import Connect from './sections/Connect';
import Highrise from './sections/Highrise';
import QualitySafety from './sections/QualitySafety';
import Projects from './sections/Projects';
import Clientele from './sections/Clientele';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedProjects />
      <About />
      <Team />
      <Presence />
      <Highrise />
      <QualitySafety />
      <Projects />
      <Clientele />
      <Firms />
      <Connect />
      <Footer />
    </>
  );
}

export default App;
