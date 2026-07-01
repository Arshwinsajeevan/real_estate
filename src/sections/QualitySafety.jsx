import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Gem, Home } from 'lucide-react';
import './QualitySafety.css';

const standards = [
  {
    icon: <Gem size={24} strokeWidth={1.5} />,
    title: 'Masterful Craftsmanship',
    description: 'Every residence features premium imported finishes, expansive layouts, and meticulous attention to aesthetic detail.'
  },
  {
    icon: <ShieldCheck size={24} strokeWidth={1.5} />,
    title: '24/7 Advanced Security',
    description: 'Your peace of mind is paramount. Enjoy multi-tier surveillance, smart home access, and round-the-clock secure perimeters.'
  },
  {
    icon: <Home size={24} strokeWidth={1.5} />,
    title: 'Enduring Architecture',
    description: 'Built to be a safe haven for generations. We combine stunning architectural design with structurally resilient, premium materials.'
  }
];

const QualitySafety = () => {
  return (
    <section className="quality-section" id="quality">
      <div className="container quality-container">
        <div className="quality-content">
          <motion.div 
            className="quality-header-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="section-subtitle">Premium Living</span>
            <h2 className="section-title">Quality & Safety <br/>Without Exception</h2>
            <p className="quality-intro">
              We don't just build apartments; we curate secure, world-class environments where your family can thrive in absolute luxury and complete peace of mind.
            </p>
          </motion.div>

          <div className="quality-list">
            {standards.map((item, index) => (
              <motion.div 
                key={index} 
                className="quality-list-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="quality-icon-box">
                  {item.icon}
                </div>
                <div className="quality-item-text">
                  <h3 className="quality-item-title">{item.title}</h3>
                  <p className="quality-item-desc">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          className="quality-image-wrapper"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img 
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" 
            alt="Engineering Excellence" 
            className="quality-image"
          />
          <div className="quality-image-accent"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default QualitySafety;
