import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Connect.css';

const Connect = () => {
  return (
    <section id="contact" className="connect-section">
      <div className="connect-bg-image"></div>
      <div className="connect-overlay"></div>
      
      <div className="container connect-container">
        <div className="connect-grid">
          
          {/* Left Side: Contact Info */}
          <motion.div 
            className="connect-info"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="connect-subtitle">GET IN TOUCH</h4>
            <h2 className="connect-title">Let's Connect!</h2>
            <p className="connect-description">
              Have a visionary project in mind? We'd love to hear about it. Reach out to our team of experts and let's build the future together.
            </p>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="icon-circle"><MapPin size={20} /></div>
                <div>
                  <h5>Head Office</h5>
                  <p>104, Hubtown Viva, Jogeshwari East, Mumbai - 400060</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-circle"><Phone size={20} /></div>
                <div>
                  <h5>Phone</h5>
                  <p>+022-62389099</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-circle"><Mail size={20} /></div>
                <div>
                  <h5>Email</h5>
                  <p>sales@corecreative.in</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div 
            className="connect-form-wrapper"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form className="connect-form glass-panel" onSubmit={(e) => e.preventDefault()}>
              <h3 className="form-heading">Send us a message</h3>
              
              <div className="form-group">
                <input type="text" id="name" placeholder=" " className="form-input" required />
                <label htmlFor="name" className="form-label">Full Name</label>
              </div>
              
              <div className="form-group">
                <input type="email" id="email" placeholder=" " className="form-input" required />
                <label htmlFor="email" className="form-label">Email Address</label>
              </div>
              
              <div className="form-group">
                <input type="tel" id="phone" placeholder=" " className="form-input" required />
                <label htmlFor="phone" className="form-label">Phone Number</label>
              </div>
              
              <div className="form-group">
                <textarea id="message" placeholder=" " className="form-input" rows="3" required></textarea>
                <label htmlFor="message" className="form-label">Your Message</label>
              </div>
              
              <button type="submit" className="btn-primary form-submit-btn">
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Connect;
