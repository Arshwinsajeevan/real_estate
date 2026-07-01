import React from 'react';
import { motion } from 'framer-motion';
import { Building2, IndianRupee } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      name: 'Rivali Park Phase 2',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      type: 'Residential',
      status: 'Awarded',
      floors: 45,
      value: '₹ 9 Cr',
      internal: '4,000,000 sq ft',
      external: '1,500,000 sq ft',
    },
    {
      id: 2,
      name: 'Runwal Avenue',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      type: 'Residential',
      status: 'Awarded',
      floors: 50,
      value: '₹ 4 Cr',
      internal: '1,000,000 sq ft',
      external: '500,000 sq ft',
      civil: '500,000 sq ft'
    },
    {
      id: 3,
      name: 'Arkade Rare',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      type: 'Residential',
      status: 'Awarded',
      floors: 20,
      value: '₹ 8 Cr',
      internal: '2,000,000 sq ft',
      external: '1,000,000 sq ft',
    },
    {
      id: 4,
      name: 'Runwal One (Thane)',
      image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800&q=80',
      type: 'Residential',
      status: 'Awarded',
      floors: 67,
      value: '₹ 2 Cr',
      internal: '200,000 sq ft',
      external: null
    }
  ];

  return (
    <section id="projects" className="projects-section section-padding bg-muted">
      <div className="container">
        <div className="projects-header">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">New Projects Awarded To Us</h2>
            <p className="section-description">Recently awarded projects trusted to our team for high-quality, safety-first delivery.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <button className="btn-primary">View all projects</button>
          </motion.div>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="project-image-container">
                <img src={project.image} alt={project.name} className="project-image" />
                <div className="project-badges">
                  <span className="badge badge-status">{project.status}</span>
                  <span className="badge badge-type">{project.type}</span>
                </div>
              </div>
              
              <div className="project-details">
                <div className="project-stats-row">
                  <div className="stat-pill"><Building2 size={14}/> {project.floors} Floors</div>
                  <div className="stat-pill"><span>₹</span> {project.value}</div>
                </div>
                
                <div className="project-specs">
                  {project.internal && <div className="spec-pill">Internal • {project.internal}</div>}
                  {project.external && <div className="spec-pill">External • {project.external}</div>}
                  {project.civil && <div className="spec-pill">Civil • {project.civil}</div>}
                </div>
              </div>
              
              <div className="project-footer">
                <h3>{project.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
