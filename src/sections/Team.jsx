import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import './Team.css';

const teamMembers = [
  {
    name: 'Vikram Singhania',
    role: 'Founder & Chairman',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800',
    quote: '"Real estate is not just about building walls; it\'s about creating ecosystems where life thrives."',
  },
  {
    name: 'Aisha Mehta',
    role: 'Chief Architect',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
    quote: '"Design must serve the future. We blend sustainable engineering with timeless aesthetics."',
  },
  {
    name: 'Rohan Kapoor',
    role: 'Head of Operations',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800',
    quote: '"Execution is everything. We pride ourselves on delivering uncompromising quality, on time, every time."',
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

const Team = () => {
  return (
    <section className="team-section" id="team">
      <div className="container">
        <motion.div 
          className="team-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="section-subtitle">Leadership</span>
          <h2 className="section-title">The Visionaries <br/>Behind The Core</h2>
        </motion.div>

        <motion.div 
          className="team-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {teamMembers.map((member, index) => (
            <motion.div key={index} className="team-card" variants={cardVariants}>
              <div className="team-image-wrapper">
                <img src={member.image} alt={member.name} className="team-image" />
                <div className="team-social-overlay">
                  <a href="#phone" className="social-icon"><Phone size={20} /></a>
                  <a href="#mail" className="social-icon"><Mail size={20} /></a>
                </div>
              </div>
              <div className="team-info">
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p className="team-quote">{member.quote}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
