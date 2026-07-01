import React from 'react';
import { motion } from 'framer-motion';
import { Hexagon, Triangle, Circle, Square, Diamond, Star, Cloud, Anchor } from 'lucide-react';
import './Clientele.css';

// Placeholder premium corporate clients
const clientsRow1 = [
  { name: 'AERIS Finance', icon: <Triangle size={28} /> },
  { name: 'NEXUS Corp', icon: <Hexagon size={28} /> },
  { name: 'LUMINA Tech', icon: <Circle size={28} /> },
  { name: 'VERTEX Global', icon: <Diamond size={28} /> },
  { name: 'AURORA Group', icon: <Star size={28} /> },
  { name: 'AERIS Finance', icon: <Triangle size={28} /> },
  { name: 'NEXUS Corp', icon: <Hexagon size={28} /> },
  { name: 'LUMINA Tech', icon: <Circle size={28} /> },
  { name: 'VERTEX Global', icon: <Diamond size={28} /> },
  { name: 'AURORA Group', icon: <Star size={28} /> },
];

const clientsRow2 = [
  { name: 'OMNI Systems', icon: <Square size={28} /> },
  { name: 'QUANTUM Inc', icon: <Cloud size={28} /> },
  { name: 'ZENITH Capital', icon: <Anchor size={28} /> },
  { name: 'ELEVATE Real', icon: <Triangle size={28} /> },
  { name: 'PINNACLE', icon: <Hexagon size={28} /> },
  { name: 'OMNI Systems', icon: <Square size={28} /> },
  { name: 'QUANTUM Inc', icon: <Cloud size={28} /> },
  { name: 'ZENITH Capital', icon: <Anchor size={28} /> },
  { name: 'ELEVATE Real', icon: <Triangle size={28} /> },
  { name: 'PINNACLE', icon: <Hexagon size={28} /> },
];

const Clientele = () => {
  return (
    <section className="clientele-section" id="clientele">
      <div className="container">
        <motion.div 
          className="clientele-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="section-subtitle">Corporate Partnerships</span>
          <h2 className="section-title">Trusted By Industry Leaders</h2>
          <p className="clientele-intro">
            Our commitment to architectural excellence has made us the preferred real estate partner for leading global corporations and elite institutions.
          </p>
        </motion.div>
      </div>

      {/* Infinite scrolling marquees */}
      <div className="marquee-container">
        <div className="marquee-track track-left">
          {clientsRow1.map((client, index) => (
            <div className="client-logo-card" key={`row1-${index}`}>
              {client.icon}
              <span className="client-name">{client.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="marquee-container" style={{ marginTop: '2rem' }}>
        <div className="marquee-track track-right">
          {clientsRow2.map((client, index) => (
            <div className="client-logo-card" key={`row2-${index}`}>
              {client.icon}
              <span className="client-name">{client.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clientele;
