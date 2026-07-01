import React from 'react';
import { motion } from 'framer-motion';
import './Highrise.css';

const Highrise = () => {
  const highrises = [
    { name: 'Core Chesterton', floors: 12, height: 20 },
    { name: 'Creative Luxuria', floors: 28, height: 40 },
    { name: 'Core Fortune City', floors: 36, height: 50 },
    { name: 'The Landmark', floors: 78, height: 80 },
    { name: 'Minerva Prime', floors: 90, height: 100 }
  ];

  const stats = [
    { value: '15+', label: 'Years of Excellence' },
    { value: '3.5 Cr sqft', label: 'Total Area Developed' },
    { value: '25 k+', label: 'Happy Families' },
    { value: '50+', label: 'Awards Won' },
    { value: '120+', label: 'Premium Projects Delivered' },
    { value: '45+', label: 'Ongoing Developments' },
    { value: '5+', label: 'Cities with Presence' },
    { value: '99%', label: 'On-Time Delivery Rate' }
  ];

  return (
    <section className="highrise-section section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="highrise-title">Number of Highrise Projects</h2>
        </div>

        <div className="chart-container">
          <div className="chart-baseline"></div>
          <div className="chart-bars">
            {highrises.map((building, index) => (
              <div key={building.name} className="chart-bar-wrapper">
                <div className="floors-label">{building.floors} Floors</div>
                <motion.div 
                  className="building-bar"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${building.height}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                >
                  <div className="building-windows"></div>
                </motion.div>
                <div className="building-name">{building.name}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx} 
              className="stat-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highrise;
