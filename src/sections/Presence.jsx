import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import India from "@svg-maps/india";
import './Presence.css';

const CustomSVGMap = ({ map, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox={map.viewBox}
    className={className}
    aria-label={map.label}
  >
    {map.locations.map(location => (
      <path
        key={location.id}
        id={location.id}
        name={location.name}
        d={location.path}
        tabIndex="0"
      />
    ))}
  </svg>
);

const Presence = () => {
  const cities = ['Pune', 'Nagpur', 'Delhi', 'Mumbai'];

  return (
    <section id="presence" className="presence-section section-padding bg-muted">
      <div className="container presence-container">
        <motion.div 
          className="presence-map-container"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Using a beautifully styled placeholder map for demonstration */}
          <div className="map-placeholder">
            <div className="map-graphic glass-card">
               <CustomSVGMap map={India} className="india-svg-map" />
               <div className="city-pin" style={{ top: '28%', left: '33%' }}>
                  <MapPin size={16} fill="black" /> <span>New Delhi</span>
               </div>
               <div className="city-pin" style={{ top: '56%', left: '26%' }}>
                  <MapPin size={16} fill="black" /> <span>Mumbai</span>
               </div>
               <div className="city-pin" style={{ top: '60%', left: '29%' }}>
                  <MapPin size={16} fill="black" /> <span>Pune</span>
               </div>
               <div className="city-pin" style={{ top: '50%', left: '46%' }}>
                  <MapPin size={16} fill="black" /> <span>Nagpur</span>
               </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="presence-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="section-subtitle">OUR PRESENCE ACROSS INDIA</h4>
          <h2 className="section-title">Active across key Indian cities</h2>
          <p className="section-description">
            We execute projects through strong regional presence and coordinated site teams in Pune, Nagpur, Delhi, and Mumbai.
          </p>
          
          <div className="city-tags">
            {cities.map((city) => (
              <span key={city} className="city-tag">{city}</span>
            ))}
          </div>

          <button className="btn-primary mt-4">Contact Us</button>
        </motion.div>
      </div>
    </section>
  );
};

export default Presence;
