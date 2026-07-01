import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <img 
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80" 
          alt="Modern Bright Real Estate" 
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-text-box"
        >
          <h1>Building The Future With <span className="text-primary">Core & Creative</span></h1>
          <p>We are a premier real estate firm delivering high-quality, safety-first projects across key Indian cities. Experience the art of colouring landmarks.</p>
          <div className="hero-buttons">
            <button className="btn-primary">Explore Projects</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
