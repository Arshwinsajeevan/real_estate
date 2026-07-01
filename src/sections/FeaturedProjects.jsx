import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FeaturedProjects.css';

const projects = [
  {
    id: 1,
    title: 'Runwal Bliss',
    description: 'A premium residential development offering a serene lifestyle amidst the bustling city. The project encompasses multiple high-rise towers designed with modern aesthetics and top-tier amenities. Core & Creative has been entrusted with complete civil and structural works.',
    status: 'Awarded',
    type: 'Residential',
    floors: '40 Floors',
    value: '₹ 12 Cr',
    internalSqFt: '1,500,000 sq ft',
    externalSqFt: '800,000 sq ft',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80'
  },
  {
    id: 2,
    title: 'Arkade Rare',
    description: 'We have been awarded the internal and external painting works for Arkade Rare, a premium residential development. The project comprises seven towers of 17 storeys each along with five podium levels, making it a large-scale and significant assignment.',
    status: 'Awarded',
    type: 'Residential',
    floors: '20 Floors',
    value: '₹ 8 Cr',
    internalSqFt: '2,000,000 sq ft',
    externalSqFt: '1,000,000 sq ft',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80'
  },
  {
    id: 3,
    title: 'Runwal One (Thane)',
    description: 'A landmark commercial and residential hybrid project in Thane. This iconic structure is set to redefine the skyline. Our team is executing the high-quality external finishing and advanced safety engineering throughout the complex.',
    status: 'In Progress',
    type: 'Mixed Use',
    floors: '67 Floors',
    value: '₹ 25 Cr',
    internalSqFt: '3,000,000 sq ft',
    externalSqFt: '1,200,000 sq ft',
    image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=600&q=80'
  }
];

const FeaturedProjects = () => {
  const [currentIndex, setCurrentIndex] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
  };

  const currentProject = projects[currentIndex];

  const getVisibleProjects = () => {
    const prev = (currentIndex - 1 + projects.length) % projects.length;
    const next = (currentIndex + 1) % projects.length;
    return [projects[prev], projects[currentIndex], projects[next]];
  };

  const visibleProjects = getVisibleProjects();

  return (
    <section className="featured-section">
      <div className="featured-background">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80" 
          alt="Cityscape" 
        />
        <div className="featured-overlay"></div>
      </div>

      <div className="container featured-container">
        <div className="featured-content">
          <h2 className="featured-main-title">Featured Projects</h2>
          
          <div className="featured-layout">
            {/* Left Content Area */}
            <div className="featured-details-wrapper">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProject.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                  className="featured-details"
                >
                  <h3 className="project-title">{currentProject.title}</h3>
                  <p className="project-description">{currentProject.description}</p>
                  
                  <div className="project-badges-row">
                    <span className="featured-badge primary-badge">{currentProject.status}</span>
                    <span className="featured-badge secondary-badge">{currentProject.type}</span>
                    <span className="featured-badge icon-badge">🏢 {currentProject.floors}</span>
                    <span className="featured-badge icon-badge">₹ {currentProject.value}</span>
                  </div>
                  
                  <div className="project-sqft-row">
                    <span className="sqft-pill">Internal • {currentProject.internalSqFt}</span>
                    <span className="sqft-pill">External • {currentProject.externalSqFt}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Carousel Area */}
            <div className="featured-carousel">
              <div className="carousel-cards">
                {visibleProjects.map((proj, index) => {
                  let positionClass = 'card-prev';
                  if (index === 1) positionClass = 'card-active';
                  if (index === 2) positionClass = 'card-next';

                  return (
                    <motion.div 
                      key={`${proj.id}-${index}`}
                      className={`carousel-card ${positionClass}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      onClick={() => {
                        if (index === 0) handlePrev();
                        if (index === 2) handleNext();
                      }}
                    >
                      <img src={proj.image} alt={proj.title} />
                      <div className="card-label">
                        {proj.title}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              
              <div className="carousel-controls">
                <button onClick={handlePrev} className="control-btn" aria-label="Previous Project">
                  &#8592;
                </button>
                <div className="carousel-dots">
                  {projects.map((_, idx) => (
                    <span 
                      key={idx} 
                      className={`dot ${idx === currentIndex ? 'active' : ''}`}
                      onClick={() => setCurrentIndex(idx)}
                    />
                  ))}
                </div>
                <button onClick={handleNext} className="control-btn" aria-label="Next Project">
                  &#8594;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
