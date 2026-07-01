import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section section-padding bg-muted">
      <div className="container about-container">
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="section-subtitle">ABOUT CORE & CREATIVE</h4>
          <h2 className="about-title">
            Resourceful.<br />
            Reliable. Refined.
          </h2>
          <p className="about-description">
            A new generation firm with a core focus on building activities, at Core & Creative we strive for customer satisfaction without compromising on the quality of our work and structures. We hold an unmatched reputation for perfection, which is backed up by our proven track record: quality, expertise, workmanship, service, competence, and reliability to deliver our impressive portfolio of projects.
          </p>
          <button className="btn-primary mt-4">Know More About Us</button>
        </motion.div>

        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="arch-image-container">
            <img 
              src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800&q=80" 
              alt="Beautiful Modern Skyscraper" 
              className="arch-image"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
